---

description: "Task list for Hub tile polish and Housie called-number access (issues #1, #2, #3)"
---

# Tasks: Hub Tile Polish and Housie Called-Number Access

**Input**: Design documents from `specs/012-hub-tile-housie-fixes/`

**Prerequisites**: plan.md and spec.md required; research.md, contracts/, and quickstart.md available

**Tests**: Use browser measurements, the two-client Housie checkpoint, `npm run build`, and `npm run smoke` per the constitution; do not add a test framework.

**Organization**: Tasks are grouped by user story so each can be verified independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable across different files with no incomplete dependency
- **[Story]**: User story label ([US1] through [US4])
- Every task includes an exact file path

## Phase 1: Setup

**Purpose**: Establish baselines before behavior changes

- [x] T001 Capture baseline Hub screenshots and tile dead-space measurements at the nine matrix viewports in `specs/012-hub-tile-housie-fixes/evidence/baseline.md`
- [x] T002 Create the verification ledger in `specs/012-hub-tile-housie-fixes/verification.md`

---

## Phase 2: Foundational

**Purpose**: Lock the boundaries every story must preserve

- [x] T003 Confirm no change is needed in `shared/src/protocol.ts`, `server/src/**`, or the game catalog `shared/src/games.ts` (FR-015) and record it in `specs/012-hub-tile-housie-fixes/verification.md`

**Checkpoint**: Baselines recorded; stories can proceed independently.

---

## Phase 3: User Story 1 - See Every Called Number on a Phone (Priority: P1) 🎯 MVP

**Goal**: Player can always open and read all 90 called numbers (FR-001 to FR-004, SC-001, SC-002; issue #2).

**Independent Test**: Two-client Housie checkpoint at the phone matrix with 30 and 90 calls.

- [x] T004 [US1] Reproduce the pre-`a6e1f4d` clipping and record it in `specs/012-hub-tile-housie-fixes/evidence/housie-called.md`
- [x] T005 [US1] Verify the viewport-level dialog in `client/src/games/housie/BallConsole.tsx` and `client/src/games/housie/BallConsole.css` shows all 90 numbers at the phone and tablet matrix
- [x] T006 [US1] Reserve a minimum ball-panel height on short wide landscape phones in `client/src/games/housie/housie.css` (FR-002)
- [x] T007 [US1] Add the "View all" safety net beside the call count in `client/src/games/housie/BallConsole.tsx` and `client/src/games/housie/BallConsole.css` (FR-003)
- [x] T008 [US1] Record two-client results for 30 and 90 calls in `specs/012-hub-tile-housie-fixes/evidence/housie-called.md`

**Checkpoint**: Issue #2 is resolved and evidenced.

---

## Phase 4: User Story 2 - Compact Hub Tiles Without Dead Space (Priority: P1)

**Goal**: Content-sized tiles with no empty band around the art (FR-005 to FR-007, SC-003, SC-004; issue #3).

**Independent Test**: Measure art region versus image at the nine matrix viewports in host and player mode.

- [x] T009 [US2] Make tiles content-sized and center the grid in `client/src/styles/hub.css` (remove size containment and stretching rows)
- [x] T010 [US2] Add per-viewport art aspect ratios and the landscape side-by-side mode using viewport media queries in `client/src/styles/hub.css`
- [x] T011 [US2] Record measurements (art vs image, overflow, clipping) in `specs/012-hub-tile-housie-fixes/evidence/hub-tiles.md`

**Checkpoint**: Dead space removed and evidenced.

---

## Phase 5: User Story 3 - Livelier, Glittering Tiles (Priority: P2)

**Goal**: Colourful animated glitter per tile with reduced-motion fallback (FR-008 to FR-010, SC-005; issue #3).

**Independent Test**: Count running tile animations in normal and reduced motion.

- [x] T012 [US3] Add the decorative glitter layer markup to `client/src/components/hub/GameCard.tsx`
- [x] T013 [US3] Add sparkle, colour-wash, sheen, and rotating-ring styles with reduced-motion fallbacks in `client/src/styles/hub.css`
- [x] T014 [US3] Verify input safety, reduced motion, and animation counts and record them in `specs/012-hub-tile-housie-fixes/evidence/hub-glitter.md`

**Checkpoint**: Glitter is live and safe.

---

## Phase 6: User Story 4 - A Housie Thumbnail That Looks Like Housie (Priority: P2)

**Goal**: Replace the Bingo-like Housie art after maintainer approval (FR-011 to FR-013, SC-006; issue #1).

**Independent Test**: Three in-context candidates, one recorded approval, shipped art free of balls and cage.

- [x] T015 [US4] Store three candidate thumbnails in `specs/012-hub-tile-housie-fixes/previews/`
- [x] T016 [US4] Render the candidates in the real tile (host and player, phone and desktop) into `specs/012-hub-tile-housie-fixes/previews/`
- [x] T017 [US4] Record the maintainer's choice in `specs/012-hub-tile-housie-fixes/previews/approval.json`
- [x] T018 [US4] Replace `client/public/brand/games/housie.webp` with the approved 768×768 art (FR-013)
- [x] T019 [US4] Verify no balls, cage, or basket and readability at 160 px, and record it in `specs/012-hub-tile-housie-fixes/evidence/hub-art-housie.md`

**Checkpoint**: Issue #1 is resolved after approval.

---

## Phase 7: Polish & Cross-Cutting

- [x] T020 Run `npm run build` and `npm run smoke` and record results in `specs/012-hub-tile-housie-fixes/verification.md`
- [x] T021 Run the responsive matrix and reduced-motion pass on the final build and record it in `specs/012-hub-tile-housie-fixes/verification.md`
- [x] T022 Update `.specify/feature.json` and confirm issues #1, #2, #3 are referenced in the final summary

## Dependencies & Execution Order

- Phase 1 → Phase 2 → stories. US1 and US2 are independent; US3 follows US2 (same stylesheet and card); US4 follows US2 so candidates are judged in the final tile.
- T017 blocks T018 and T019 (approval gate, `contracts/housie-thumbnail-approval.md`).
- T020 and T021 run after every story task is complete.
