# myArena – Copilot instructions (Spec-Driven Development)

myArena is a multiplayer game platform (Hub, private rooms, chat; Ludo, Housie, Bingo, UNO) built as an npm workspace:
`shared/` (wire protocol, shared types) → `server/` (authoritative Node + Socket.IO) → `client/` (React + Vite).
Deployed to Azure App Service S1 (`infra/`, `scripts/azure/`, `.github/workflows/azure-*.yml`).
These rules apply to VS Code Copilot and the GitHub Copilot coding agent. Path-scoped detail lives in
`.github/instructions/specs.instructions.md` and `.github/instructions/src.instructions.md`.

## 1. Read context before writing any code (mandatory)

1. `.specify/memory/constitution.md` — governs everything; it overrides plans and your preferences.
2. The governing feature folder `specs/<NNN-feature>/`: `spec.md`, `plan.md`, `tasks.md`, plus `data-model.md`,
   `contracts/*.md`, `research.md`, `quickstart.md` when relevant.
3. Architecture/ops docs when touched: `README.md`, `.azure/deployment-plan.md`, `docs/azure-release-operations.md`.
4. The existing code you will change and its callers (grep usages before editing a shared symbol).

Finding the governing feature: use the feature named in the issue/PR/prompt. Otherwise use `feature_directory` in
`.specify/feature.json`, **but it can be stale** (it may not match the area being changed). For a bug in existing behavior,
the owning spec is the one that defines that behavior (search `specs/*/spec.md` for the FR). If no spec clearly governs, or
several conflict, stop and ask (or, as the coding agent, state the assumption in the PR description). Never guess silently.
Files in `working/` are informal maintainer notes, not specs: turn their requests into a spec/task update first.

## 2. Spec-first gate and no silent drift

Do not change any of the following unless the governing `spec.md` **and** `plan.md` (and the relevant `contracts/*.md` or
`data-model.md`) are updated first, in the same change:

- Public HTTP routes (`/healthz`, `/room/{gameId}/{roomId}` links), Socket.IO events and payloads, ack/`ErrorCode` shapes
  (`shared/src/protocol.ts`; contract: `specs/001-platform-hub-rooms/contracts/realtime-events.md` and each game's `*-protocol.md`).
- Shared/room/game state shapes and game rules (`shared/src/**`, `server/src/rooms/**`, `server/src/games/**`).
- Existing user-visible behavior, game registry entries, limits, environment variables, Azure topology, slot routing, telemetry.

A bug fix that restores behavior the spec already requires needs no spec edit; cite the FR/SC it restores.
Constitution principles that are easy to break: server-authoritative state (clients send intents only, never dice results,
turns, or winners); games reuse the universal room wrapper (no parallel room/presence/chat code); graphics-first, responsive
layouts on phone/tablet/desktop in both orientations; deployments never stop the active service before a replacement is ready.
Constitution amendments require explicit maintainer approval via the `speckit-constitution` workflow.

## 3. Preserve existing context and patterns

- Reuse existing modules, helpers, hooks, stores, and CSS conventions in the same game/feature folder before adding anything new.
  No parallel abstractions, new frameworks, new state libraries, or unrequested refactors/renames/reformatting.
- Respect the layers: rules and validation in `server/src/games/<game>/`, shared wire types in `shared/src/`, presentation in
  `client/src/games/<game>/`, platform-wide capability in `client/src/components/**` and `server/src/{rooms,sockets}/**`.
  A game-specific change must not require rewriting the room wrapper.
- Keep diffs surgical. Do not edit generated or tool-managed paths: `.github/skills/speckit-*`, `.specify/scripts/**`,
  `.specify/templates/**`, `.specify/integrations/**`, `**/dist/`, `package-lock.json` (unless dependencies change), `infra/main.json`.
- Never commit secrets, tokens, or `.env` files. Do not invent Azure URLs; the verified endpoint is in `.azure/deployment-plan.md`.

## 4. Traceability

- Every change maps to specific requirement IDs in `spec.md` (`FR-###`, `SC-###`, user story `US#`) and task IDs in `tasks.md` (`T###`).
- Reference those IDs in commit messages, PR descriptions, and code comments only where non-obvious.
- When a task is done, flip its checkbox `- [ ]` → `- [x]` in `specs/<feature>/tasks.md` in the same change. Do not check off
  work that is not implemented and verified. Do not renumber or delete existing IDs.
- If the work needs a requirement or task that does not exist, add it to the spec/tasks first (new IDs, appended), then implement.
- Record verification evidence in `specs/<feature>/evidence/` or `verification.md` (scenario, expected, observed).

## 5. Verification gate (all must pass before you conclude)

This repo defines **no lint or test-runner scripts**, and the constitution (Principle III) favors fast smoke checks and
deterministic checkpoints over broad suites. Do not invent `npm test`/`npm run lint`. Run from the repo root (Node ≥ 22):

```powershell
npm ci                 # only if dependencies changed or node_modules is missing
npm run build          # shared (tsc) → server (tsc) → client (tsc --noEmit + vite build); this is the type-check gate
npm run smoke          # headless two-client room-engine check; needs the build above
npm run smoke -- --rooms 50   # also, when room/capacity/connection logic changed (about 200 sockets)
```

- Infra / Azure / workflow changes additionally: `az bicep build --file infra/main.bicep --stdout` and the checks in
  `.github/workflows/azure-validate.yml` (`npm run azure:preflight`, `npm run verify:telemetry`, `npm run verify:metered`,
  `npm run release:artifact`). Anything needing Azure login you cannot run must be recorded as **pending**, never as passed.
- UI changes: inspect in a browser at phone, tablet, and desktop sizes (portrait and landscape where applicable) and save evidence.
- Multiplayer state changes: check with two clients (legal/illegal actions, turn/winner agreement, reconnect resync).
- Report the exact commands run and their results. Local-only checks are not deployment verification.
