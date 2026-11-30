# Implementation Plan: Hub Tile Polish and Housie Called-Number Access

**Branch**: `012-hub-tile-housie-fixes` | **Date**: 2026-11-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/012-hub-tile-housie-fixes/spec.md`

## Summary

Client-only presentation work. Housie keeps the viewport-level (portal) history dialog from commit `a6e1f4d`, adds a minimum ball-panel height for short wide landscape phones, and adds a "View all" safety net so the full call history is always reachable. Hub tiles stop stretching to fill the viewport: they become content-sized (no size containment), the art region keeps a per-viewport aspect ratio, and the existing side-by-side landscape arrangement is re-expressed with viewport media queries. A decorative glitter layer (sparkles, colour wash, shine sweep) is added per tile with explicit reduced-motion fallbacks. The Housie thumbnail is replaced only after the maintainer approves one of three in-context candidates.

## Technical Context

**Language/Version**: TypeScript 5.6 on Node.js 22; TSX/JSX in React 19

**Primary Dependencies**: React 19, Vite 6, existing CSS only (no animation or image libraries added to the product)

**Storage**: None. No data-model change.

**Testing**: `npm run build` (type-check gate), `npm run smoke`, browser viewport/reduced-motion measurements, two-client Housie checkpoint

**Target Platform**: Azure App Service S1 (unchanged); current phone, tablet, desktop, and ultrawide browsers

**Project Type**: TypeScript monorepo (`shared/`, `server/`, `client/`); this feature touches `client/` only

**Performance Goals**: Glitter animates transform/opacity only; at most 12 sparkle elements per tile (48 total); no layout shift

**Constraints**: Server-authoritative play untouched; honor reduced motion; no horizontal overflow; keep `width`/`height` on tile images; no new runtime dependency

**Scale/Scope**: Four Hub tiles, one Housie dialog, one Housie asset, nine-viewport responsive matrix plus phone landscape set

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Repository and Azure-Ready Hosting**: PASS. No deployment change.
- **Graphics-First Experience**: PASS. Responsive, reduced-motion, and visual acceptance are primary outputs.
- **Velocity and Pragmatic Verification**: PASS. Measured browser checks, not new suites.
- **Platform and Game Decoupling**: PASS. Hub work is platform-owned; Housie work stays in `client/src/games/housie/`.
- **Server-Authoritative Real-Time Play**: PASS. No state or protocol change.

**Gate result**: PASS. No exception requires justification.

## Project Structure

### Documentation (this feature)

```text
specs/012-hub-tile-housie-fixes/
├── plan.md
├── spec.md
├── tasks.md
├── research.md
├── quickstart.md
├── verification.md
├── contracts/
│   ├── housie-called-history.md
│   ├── hub-tile-layout.md
│   └── housie-thumbnail-approval.md
├── checklists/requirements.md
├── evidence/
└── previews/
```

### Source Code (repository root)

```text
client/
├── public/brand/games/housie.webp          # replaced only after approval (US4)
└── src/
    ├── components/hub/GameCard.tsx         # glitter layer markup (US3)
    ├── styles/hub.css                      # content-sized tiles, art ratio, glitter (US2, US3)
    └── games/housie/
        ├── BallConsole.tsx / .css          # dialog portal (a6e1f4d), View-all safety net (US1)
        └── housie.css                      # short wide landscape ball-panel height (US1)
```

**Structure Decision**: Reuse the existing `GameCard`, `hub.css`, and Housie `BallConsole`/`housie.css`. No new modules, hooks, or libraries.

## Phase 0: Research

See [research.md](research.md). Decisions: content-sized tiles via `container-type` removal; viewport media queries for layout modes; CSS-only glitter; keep the portal dialog.

## Phase 1: Design

- [contracts/housie-called-history.md](contracts/housie-called-history.md)
- [contracts/hub-tile-layout.md](contracts/hub-tile-layout.md)
- [contracts/housie-thumbnail-approval.md](contracts/housie-thumbnail-approval.md)
- [quickstart.md](quickstart.md)
- Data model: no change (no new entities beyond presentation).

## Post-Design Constitution Check

PASS. The design adds no platform capability to a single game and no game logic to the Hub.

## Complexity Tracking

No violations.
