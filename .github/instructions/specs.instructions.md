---
applyTo: "specs/**/*.md,.specify/memory/**/*.md"
---

# Rules for specifications, plans, tasks, contracts, and the constitution

Applies to `specs/<NNN-feature>/**` (`spec.md`, `plan.md`, `tasks.md`, `research.md`, `data-model.md`, `quickstart.md`,
`verification.md`, `contracts/*.md`, `checklists/*.md`, `evidence/*.md`) and `.specify/memory/constitution.md`.
Read `.specify/memory/constitution.md` first. Prefer the `speckit-*` skills (`.github/skills/`) to create or revise these files.

## Preserve identity and structure

- Keep every existing requirement ID (`FR-###`, `SC-###`), user story (`User Story N`), edge case, and task ID (`T###`).
  Never renumber, reuse, or reorder IDs. New items take the next unused number and are appended in their section.
- Keep the template section structure (`.specify/templates/*-template.md`): in `spec.md` — Clarifications, User Scenarios &
  Testing, Edge Cases, Requirements, Key Entities, Success Criteria, Assumptions, Constitution Compliance; in `plan.md` —
  Summary, Technical Context, Constitution Check, Project Structure, Phase 0/1, Post-Design Constitution Check, Complexity Tracking.
- Keep RFC-2119 wording (`MUST`, `MUST NOT`, `MAY`) and each requirement's `**FR-###**:` format.
- Do not delete or silently rewrite an existing requirement. To retire one, keep the line, prefix it with
  `**[DEPRECATED]**`, add `Superseded by FR-###` (or the reason) and the date. To change one materially, add a dated entry under
  `## Clarifications` and update the requirement, or add a new ID that supersedes it. Deleting is allowed only when the
  maintainer explicitly instructs it in the current request.

## Testable acceptance criteria

- Every requirement stays verifiable: observable behavior, concrete thresholds, and (for UI) the viewport/orientation matrix.
  User stories keep Given/When/Then acceptance scenarios and independent-test notes.
- Each success criterion (`SC-###`) must be measurable; do not weaken one to make an implementation pass.
- New or changed requirements must state platform-vs-game ownership, server-authoritative behavior, and visual acceptance,
  and keep the Constitution Compliance / Constitution Check sections accurate.

## Keep documents consistent

- Spec-first: change `spec.md`, then `plan.md`, `data-model.md`, and `contracts/*.md`, then `tasks.md`, together in one change.
  A contract file (e.g., `contracts/realtime-events.md`, `*-protocol.md`) is the source of truth for events/payloads and must match
  `shared/src/protocol.ts` and the server handlers after the change.
- `tasks.md`: keep the `- [ ] T### [P?] [US#] Description with exact file path` format and phase grouping; flip checkboxes only
  for work that is implemented and verified; never delete completed tasks.
- Evidence (`evidence/`, `verification.md`) is a historical record: append new dated entries instead of rewriting past results;
  unavailable verification is recorded as **pending**.
- Do not hard-code future Azure URLs or credentials. Subscription/resource facts must match the constitution.

## Constitution (`.specify/memory/constitution.md`)

Edit only through the `speckit-constitution` workflow with explicit maintainer approval. Bump the version (semver), update
**Last Amended**, keep the original **Ratified** date, and follow the Governance section.
