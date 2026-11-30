[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$CandidateUrl,
  [string]$CandidateVerifierToken = $env:CANDIDATE_VERIFIER_TOKEN,
  # App Service restarts the slot lazily after a setting change, so the previous process keeps
  # answering /healthz until then. The candidate's RELEASE_ID is set together with the verifier hash.
  [string]$ExpectedReleaseId = $env:GITHUB_SHA,
  [int]$Attempts = 60,
  [int]$PollSeconds = 10,
  [int]$StableSeconds = 30
)

$ErrorActionPreference = 'Stop'
if ([Uri]$CandidateUrl -and ([Uri]$CandidateUrl).Scheme -ne 'https') {
  throw 'CandidateUrl must use HTTPS outside local smoke validation.'
}
if (-not $CandidateVerifierToken) {
  throw 'A short-lived candidate verifier token is required for staging room creation.'
}

$healthy = $false
$lastSeen = 'no response'
for ($i = 0; $i -lt $Attempts; $i++) {
  try {
    $response = Invoke-RestMethod -Uri "$($CandidateUrl.TrimEnd('/'))/healthz" -Method Get
    $lastSeen = "status=$($response.status) slot=$($response.slot) releaseId=$($response.releaseId) verifierConfigured=$($response.candidateVerifierConfigured) uptimeSec=$($response.uptimeSec)"
    $ready = $response.status -eq 'ok' -and $response.slot -eq 'staging'
    if ($ready -and $ExpectedReleaseId) {
      $ready = $response.releaseId -eq $ExpectedReleaseId -and $response.candidateVerifierConfigured -eq $true
    }
    # Uptime resets on a restart, so a process that has been up for the stability window is the final one.
    if ($ready -and [double]$response.uptimeSec -ge $StableSeconds) {
      $healthy = $true
      break
    }
  } catch {
    # Warm-up is intentionally retried.
  }
  Start-Sleep -Seconds $PollSeconds
}
if (-not $healthy) {
  throw "Candidate '$CandidateUrl' did not become ready as the staging slot for release '$ExpectedReleaseId' within $($Attempts * $PollSeconds) seconds. Last health: $lastSeen"
}

$oldVerifier = $env:CANDIDATE_VERIFIER_TOKEN
$oldSmokeUrl = $env:SMOKE_URL
$oldCandidateOnly = $env:SMOKE_CANDIDATE_ONLY
$oldSmokeTestOrigin = $env:SMOKE_TEST_ORIGIN
try {
  $env:CANDIDATE_VERIFIER_TOKEN = $CandidateVerifierToken
  $env:SMOKE_URL = $CandidateUrl
  $env:SMOKE_CANDIDATE_ONLY = '1'
  $productionHost = ([Uri]$CandidateUrl).Host -replace '-staging\.azurewebsites\.net$', '.azurewebsites.net'
  $env:SMOKE_TEST_ORIGIN = "https://$productionHost"
  & npm run smoke
  if ($LASTEXITCODE -ne 0) {
    throw 'Candidate room-flow smoke validation failed.'
  }
} finally {
  $env:CANDIDATE_VERIFIER_TOKEN = $oldVerifier
  $env:SMOKE_URL = $oldSmokeUrl
  $env:SMOKE_CANDIDATE_ONLY = $oldCandidateOnly
  $env:SMOKE_TEST_ORIGIN = $oldSmokeTestOrigin
  $CandidateVerifierToken = ''
}

[ordered]@{
  candidateUrl = $CandidateUrl
  releaseId = $response.releaseId
  health = 'pass'
  https = 'pass'
  websocket = 'pass'
  roomFlow = 'pass'
  verifierMasked = $true
} | ConvertTo-Json
