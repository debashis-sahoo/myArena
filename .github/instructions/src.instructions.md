---
applyTo: "shared/src/**,server/src/**,server/scripts/**,client/src/**"
---

# Rules for source code (`shared/`, `server/`, `client/`)

Before editing, you must already have read the constitution and the governing `specs/<feature>/spec.md`, `plan.md`, `tasks.md`
and relevant `contracts/*.md` (see `.github/copilot-instructions.md`). If you have not, stop and read them first.

## Traceability

- Identify the `FR-###` / `SC-###` / `T###` IDs your change implements before writing code; keep the change within those tasks.
- Update `specs/<feature>/tasks.md` checkboxes and add verification evidence in the same change. If behavior must differ from
  the spec, update `spec.md`, `plan.md`, and the contract first; never let code and spec disagree.

## Preserve existing contracts and state

- `shared/src/protocol.ts`, `shared/src/games.ts`, `shared/src/limits.ts`, and `shared/src/<game>/types.ts` are shared contracts.
  Do not rename, remove, retype, or repurpose event names, payload fields, `ErrorCode` values, state shapes, or limits. Additive,
  backward-compatible changes require the contract/spec update first. Update both server and client when a shared type changes.
- Rooms, presence, invites, host controls, and chat live in the platform (`server/src/rooms/**`, `server/src/sockets/**`,
  `client/src/components/room/**`, `client/src/routes/**`, `client/src/state/**`). Game code must not reimplement them; register
  games through `server/src/games/registry.ts` and `client/src/games/registry.ts`.
- The server stays authoritative: validate membership, host permission, turn ownership, and move legality on every action,
  including AI actions. Clients send intents only and never choose dice values, advance turns, or declare winners.
  Reconnecting clients must receive an authoritative snapshot. Keep process-local room state assumptions (single worker).
- Reuse existing helpers, stores, hooks (e.g., `useFit`), art/audio modules, and CSS patterns in the same game folder.
  Do not add parallel abstractions, new dependencies, or unrequested refactors.
- UI must stay responsive and safe on phone, tablet, and desktop (both orientations): no clipping, overflow, overlapping controls,
  or hidden content; honor safe-area insets and reduced-motion preferences; support touch and pointer input.
- TypeScript is `strict` with `noUncheckedIndexedAccess` (`tsconfig.base.json`); ESM with NodeNext, so relative imports in
  `shared/` and `server/` use `.js` extensions. Do not loosen compiler options or use `any` to silence errors.

## Verification of acceptance criteria

- Each changed acceptance criterion needs evidence per constitution Principle III: a smoke check or deterministic checkpoint
  (initial state + action sequence; development-only controlled dice) and, for UI, browser screenshots/observations at phone,
  tablet, and desktop. Record scenario, expected, and observed results under `specs/<feature>/evidence/` or `verification.md`.
- Extend `server/scripts/smoke.ts` (or add a small focused automated check) only when cheaper than repeated manual checks or when
  protecting a demonstrated regression. Do not add a broad test framework or coverage targets.
- Before finishing run `npm run build` and `npm run smoke` from the repo root (add `npm run smoke -- --rooms 50` for room or
  connection changes) and report the results.
