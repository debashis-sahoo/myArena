## Summary

<!-- What changed and why, in 1-3 sentences. -->

## Governing Spec Path

<!-- e.g. specs/010-polish-gameplay-visuals -->
`specs/`

## Requirement IDs and In-Scope Task IDs

- Requirements implemented/restored (FR-### / SC-### / User Story N):
- In-scope tasks (T###, from `tasks.md`):
- [ ] Completed tasks are checked off in `specs/<feature>/tasks.md` in this PR
- [ ] Nothing outside the listed tasks was changed (no unrequested refactors)

## Spec-first check

- [ ] `spec.md` / `plan.md` / `contracts/` / `data-model.md` updated in this PR **before** any behavior, API, schema, event, route, or state change
- [ ] No spec change needed (this restores behavior the spec already requires): cite the requirement above
- [ ] No existing requirement or task ID was deleted or renumbered (retired items are marked `[DEPRECATED]`)

## Protected Context / Do-Not-Break Contracts

<!-- List what must stay compatible and confirm it is untouched, or state the additive change and where it is specified. -->

- [ ] `shared/src/protocol.ts` events, payloads, and `ErrorCode`s unchanged (or additive and specified)
- [ ] Shared/room/game state shapes and limits unchanged (or additive and specified)
- [ ] Routes, game registry entries, and environment variables unchanged (or specified)
- [ ] Server remains authoritative; clients only send intents
- [ ] Existing modules/patterns reused; no parallel abstractions
- Other protected items:

## Verification Commands

<!-- Paste exact commands and results. This repo has no lint/test scripts; do not invent them. -->

```text
npm run build   ->
npm run smoke   ->
```

- [ ] `npm run build` passes (shared, server, client type-check and build)
- [ ] `npm run smoke` passes (`npm run smoke -- --rooms 50` also run if room/connection logic changed)
- [ ] Infra/workflow changes only: `az bicep build --file infra/main.bicep --stdout` and Azure validation checks pass, or are recorded as **pending**
- [ ] UI changes: inspected at phone, tablet, and desktop sizes (portrait and landscape where applicable); screenshots in `specs/<feature>/evidence/`
- [ ] Multiplayer changes: checked with two clients, including reconnect
- [ ] Evidence (scenario, expected, observed) recorded in `specs/<feature>/evidence/` or `verification.md`

## Constitution compliance

- [ ] Applicable principles in `.specify/memory/constitution.md` reviewed; any exception is maintainer-approved and documented
- [ ] No secrets committed; no Azure URL invented
