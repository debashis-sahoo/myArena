# Verification Ledger: 012 Hub Tile Polish and Housie Called-Number Access

Verified 2026-11-30 on a local build (Windows, headless Chromium 1248 driven by a throw-away Playwright harness kept outside the repo). Production verification on the Azure endpoint is **pending**: nothing has been committed or deployed.

## Gates

- `npm run build`: PASS (shared, server, client type-check and Vite build)
- `npm run smoke`: PASS, 20 checks, including host entry, reconnect, UNO final powercard, and one-host-per-state
- `shared/` and `server/`: no change (`git diff --stat -- shared server` is empty), satisfying FR-015
- Feature-only `git diff --check`: clean. The only whitespace warnings are in the maintainer's existing edit of `working/working.md`, which this feature does not touch

## Issue map

| Issue | Spec | Result | Evidence |
|---|---|---|---|
| #2 Housie called numbers not all visible | US1, FR-001 to FR-004, SC-001, SC-002 | PASS | `evidence/housie-called.md` |
| #3 Tile dead space, colour and glitter | US2, US3, FR-005 to FR-010, SC-003 to SC-005 | PASS | `evidence/baseline.md`, `evidence/hub-tiles.md`, `evidence/hub-glitter.md` |
| #1 Housie thumbnail looks like Bingo | US4, FR-011 to FR-013, SC-006 | PASS, candidate A (brighter) approved | `evidence/hub-art-housie.md`, `previews/approval.json` |

## Responsive matrix (Hub, host and player, normal and reduced motion)

| Viewport | Dead gap | Clipped text/action | Overflow X | Animations (normal / reduced) |
|---|---:|---|---|---|
| 320×568 | 0 | none | none | 64 / 0 |
| 390×844 | 0 | none | none | 64 / 0 |
| 640×360 | 0 | none | none | 64 / 0 |
| 844×390 | 0 | none | none | 64 / 0 |
| 768×1024 | 0 | none | none | 64 / 0 |
| 1024×768 | 0 | none | none | 64 / 0 |
| 1366×768 | 0 | none | none | 64 / 0 |
| 1920×1080 | 0 | none | none | 64 / 0 |
| 2560×1440 | 0 | none | none | 64 / 0 |

(Player Hub: 60 animations in normal motion because it has no pulsing PLAY NOW button; 0 in reduced motion.) Portrait phone and short landscape pages still scroll vertically where four tiles cannot fit, exactly as before this feature.

## Housie phone matrix (player, 30 calls)

All of 320×568, 360×640, 390×844, 412×915, 568×320, 640×360, 667×375, 720×300, 740×360, 768×1024, 844×390, and 1024×768 show a complete chip row plus **View all**, with 0 clipped chips, 0 hidden board cells in the open dialog, **Close** visible, and focus returning to **View all** after Escape. 90 of 90 numbers were checked with 30 called and numbers highlighted; the board always renders all 90 cells.

## Authority boundaries

Client changes are presentational. No event, payload, state shape, or rule changed; the player still renders the call list received from the server.

## Known gaps

- The 90-calls case was exercised through the same 90-cell board (called count only changes highlighting); a full 90-draw run was not repeated.
- Real-device phone testing, Safari, and Firefox were not run; Chromium emulation with touch and 2× density was used.
- Azure production verification: pending (no deployment performed).
