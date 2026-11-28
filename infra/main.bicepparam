using './main.bicep'

param location = 'centralindia'
param webAppName = 'playmyarena'
param tags = {
  application: 'myArena'
  environment: 'production'
  owner: 'debashiss-outlook'
  region: 'centralindia'
  costGateUsd: '80'
}
