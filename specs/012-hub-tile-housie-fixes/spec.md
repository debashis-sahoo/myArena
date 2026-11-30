# Feature Specification: Hub Tile Polish and Housie Called-Number Access

**Feature Branch**: `012-hub-tile-housie-fixes`

**Created**: 2026-11-30

**Status**: In progress

**Input**: GitHub issues [#1](https://github.com/debashis-sahoo/myArena/issues/1) (Housie Hub thumbnail looks like Bingo), [#2](https://github.com/debashis-sahoo/myArena/issues/2) (Housie player cannot see all called numbers on a phone), and [#3](https://github.com/debashis-sahoo/myArena/issues/3) (Hub tiles have dead space; make them more colorful and animated with glitter).

**Relationship to earlier specs**: This feature refines `009-premium-active-hub` (Hub cards and artwork) and `010-polish-gameplay-visuals` (Housie call history, Hub thumbnails). It does not remove or renumber any requirement there. Where a requirement below tightens an earlier one, the earlier ID is cited as `009-FR-###` / `010-FR-###`.

## Clarifications

### Session 2026-11-30

- Q: Issue #2 was partly addressed by commit `a6e1f4d`; is the issue still open work? → A: Yes. The commit fixes the portrait-phone dialog clipping, but a short landscape phone (for example 844×390) still shows no recent chips and no "View all" control. Both are in scope (`010-FR-008`).
- Q: Which Housie thumbnail do we ship? → A: Three candidates are shown in context first; the maintainer chooses one (issue #1 explicitly requires this). Production art is not replaced until the choice is recorded in `previews/approval.json`.
- Q: May Hub tile art be cropped to remove dead space? → A: Only a small, bounded crop (the art keeps a safe margin). The preferred fix is that tiles size to their content, so no crop is needed on large screens.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - See Every Called Number on a Phone (Priority: P1)

As a Housie player on a phone, when I tap **View all** I want to see all 90 numbers with the called ones highlighted, in portrait or landscape, so I can check my tickets against every call.

**Why this priority**: The player cannot verify tickets if part of the history is hidden (issue #2). It is a correctness-of-information problem during live play.

**Independent Test**: Join a Housie room as a player at 320×568, 390×844, 640×360, 844×390, and 768×1024 with 30 and 90 calls made. Open **View all** and confirm all 90 numbers and **Close** are visible and operable.

**Acceptance Scenarios**:

1. **Given** a player on a phone in portrait with at least two calls, **When** they open **View all**, **Then** the dialog is centred in the viewport (not trapped inside the Current ball panel) and all 90 numbers are visible.
2. **Given** a player on a short landscape phone (844×390 or 740×360), **When** at least two numbers are called, **Then** recent-call chips and **View all** are visible in the Current ball panel.
3. **Given** the dialog is open, **When** the player presses Escape or **Close**, **Then** it closes and focus returns to the **View all** control.
4. **Given** the viewport is too small for any complete chip row, **When** at least two numbers are called, **Then** a **View all** control is still shown beside the call count.

---

### User Story 2 - Compact Hub Tiles Without Dead Space (Priority: P1)

As a host or player on a large screen, I want game tiles to be only as tall as their content so that there are no empty bands above and below the artwork.

**Why this priority**: Issue #3 shows large empty bands on desktop tiles; it makes the Hub look unfinished.

**Independent Test**: Open the Hub in host and player mode at the full responsive matrix and measure each tile's art region against its rendered image; no vertical band is empty.

**Acceptance Scenarios**:

1. **Given** a 1920×1080 or 2560×1440 viewport, **When** the Hub renders four tiles, **Then** each tile's art region is no taller than its width allows (square art, no empty band) and spare viewport height sits outside the tiles.
2. **Given** any matrix viewport, **When** tiles render, **Then** title, tagline, badge, and action remain fully visible and unclipped.
3. **Given** a short landscape viewport, **When** tiles render, **Then** the existing side-by-side (art left, text right) arrangement is kept.
4. **Given** the player Hub, **When** tiles render, **Then** they stay non-interactive showcases and the host Hub tiles stay launchable.

---

### User Story 3 - Livelier, Glittering Tiles (Priority: P2)

As a host or player, I want each game tile to shimmer with colourful, animated glitter so the Hub feels like an exciting gaming platform.

**Why this priority**: Requested in issue #3; it supports the graphics-first principle but does not change functionality.

**Independent Test**: Load the Hub in normal motion and observe twinkling sparkles, a colour wash, and a periodic shine sweep on every tile; then enable reduced motion and confirm nothing animates while the tiles stay legible.

**Acceptance Scenarios**:

1. **Given** normal motion, **When** a tile is visible, **Then** it shows twinkling multi-colour sparkles, a slow colour wash, and a periodic shine sweep over the art.
2. **Given** the effects are running, **When** the user taps or clicks a tile or its action, **Then** the effects never intercept input or hide text and controls.
3. **Given** reduced motion is requested, **When** the Hub renders, **Then** no effect animates; a small static sparkle set may remain.

---

### User Story 4 - A Housie Thumbnail That Looks Like Housie (Priority: P2)

As a host or player, I want the Housie tile to show Housie tickets with ticks, crosses, and pens instead of Bingo balls and a ball basket, so it is not confused with Bingo.

**Why this priority**: Issue #1; Housie and Bingo currently look alike on the Hub.

**Independent Test**: Review three candidate thumbnails in the real tile (host and player, phone and desktop), choose one, and confirm the shipped art has no balls or cage.

**Acceptance Scenarios**:

1. **Given** the maintainer has not yet chosen, **When** candidates are shown, **Then** at least three distinct thumbnails are presented in context and production art is unchanged.
2. **Given** a chosen candidate, **When** the Hub renders, **Then** the Housie tile shows multiple tickets with tick or cross marks and at least one pen, and no bingo balls, ball cage, or basket.
3. **Given** the image fails to load, **When** the tile renders, **Then** the neutral fallback appears with no layout change (`009-FR-010`).

### Edge Cases

- A Housie player has exactly 1 call: there are no previous calls, so no **View all** is needed; at 2 or more the control must exist.
- The player rotates the device while the dialog is open; the dialog re-fits and stays inside the viewport.
- Very short viewports (for example 720×300): the dialog scrolls internally rather than clipping the board or **Close**.
- The Hub is shown with browser text scaling at 200%; tiles grow with content rather than clipping the action.
- A tile's artwork fails to load: the fallback fills the same square art region.
- Reduced-motion users never see animated glitter, sheen, or colour wash.
- Ultra-wide screens keep one row of four content-sized tiles, centred vertically.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The Housie **View all** dialog MUST render at viewport level so that no ancestor panel clips it, and it MUST show all 90 numbers and the **Close** control without clipping at every viewport in the responsive matrix; if the viewport is shorter than the board, the dialog MUST scroll internally. (Tightens `010-FR-008`, `010-FR-010`.)
- **FR-002**: In the Housie player view, the recent-call area MUST show at least one complete chip row plus **View all** at every viewport in the matrix once two or more numbers are called, including short wide landscape phones. (Tightens `010-FR-006`, `010-FR-008`.)
- **FR-003**: If no complete chip row fits the available region, the Housie player view MUST still render a **View all** control beside the call count. (`010-FR-008`.)
- **FR-004**: The dialog MUST keep keyboard and touch operability and MUST return focus to its trigger when closed. (`010-FR-010`.)
- **FR-005**: Hub game tiles MUST size to their content in the vertical direction; a tile MUST NOT stretch to fill remaining viewport height, and its art region MUST NOT show an empty band above or below the artwork. Spare viewport height MUST remain outside the tiles. (Tightens `009-FR-021`, `010-FR-016`.)
- **FR-006**: The Hub tile art region MUST keep a fixed aspect ratio chosen per viewport class (square by default; a small bounded landscape ratio only on short or portrait-tablet viewports to avoid unintended page scrolling), MUST reserve its size before the image loads, and MUST NOT distort the image. (`009-FR-022`, `010-FR-017`.)
- **FR-007**: Short landscape viewports MUST keep the side-by-side arrangement (art left, title, tagline, and action right) used before this feature.
- **FR-008**: Each Hub tile MUST show a decorative glitter treatment in normal motion: multi-colour twinkling sparkles using the game accent plus shared palette, a slow colour wash, and a periodic shine sweep over the art.
- **FR-009**: The glitter treatment MUST be decorative only (`pointer-events: none`, `aria-hidden`), MUST NOT change tile layout or hide text, badge, or action, MUST animate only transform and opacity, and MUST use no more than 12 sparkle elements per tile.
- **FR-010**: Under `prefers-reduced-motion: reduce`, no glitter, sheen, or colour-wash animation MUST run; a static subset MAY remain. (`010-FR-020` pattern.)
- **FR-011**: The Housie Hub thumbnail MUST depict multiple Housie tickets with visible tick and/or cross marks and at least one pen, and MUST NOT depict bingo balls, a ball cage, a basket, or a lottery machine.
- **FR-012**: At least three candidate Housie thumbnails MUST be shown in context (host and player Hub, phone and desktop) and the maintainer's choice MUST be recorded before production art is replaced.
- **FR-013**: The shipped Housie art MUST be 768×768, keep a safe margin of at least 15% on every side, match the cosmic glossy Hub art style, remain recognizable at 160 px, and keep the `width`/`height` attributes of the tile image.
- **FR-014**: Host launch behavior, player showcase behavior, the active-only catalog, accessible names, and the neutral fallback MUST be unchanged. (`009-FR-009`, `009-FR-011`, `009-FR-013`, `010-FR-017`.)
- **FR-015**: No wire protocol, room, game-rule, shared-type, server, or deployment change is permitted by this feature.

### Key Entities

- **Hub Game Tile**: Card for one active game: art region, badge, title, tagline, and mode-appropriate action or guidance, plus a decorative glitter layer.
- **Glitter Layer**: Non-interactive set of sparkle elements and sheen/wash overlays attached to a tile's art region.
- **Housie Call History View**: The full 90-number board dialog opened from the Current ball panel, plus the recent-call chip area and its **View all** trigger.
- **Thumbnail Candidate**: A proposed Housie tile image with an approval status recorded in `previews/approval.json`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: With 30 and with 90 calls, at 320×568, 360×640, 390×844, 412×915, 640×360, 740×360, 844×390, and 768×1024, 100% of the 90 numbers in the open dialog are hit-testable (not clipped) and **Close** is visible; zero horizontal page overflow.
- **SC-002**: At 844×390, 740×360, and 720×300 with at least 2 calls, at least one recent chip or a **View all** control is present (before this feature: zero at 844×390 and 740×360).
- **SC-003**: At every matrix viewport, in host and player mode, the vertical gap between a tile's art region and its displayed image is at most 4 px (before: up to 420 px at 2560×1440).
- **SC-004**: At every matrix viewport, zero clipped titles, taglines, badges, or actions and zero horizontal page overflow.
- **SC-005**: In normal motion each tile reports at least 6 running sparkle animations plus the sheen; with reduced motion the count of running animations on tiles is 0.
- **SC-006**: Three Housie candidates are shown in context and one approved choice is recorded; the shipped image has no bingo balls, cage, or basket and is readable at 160 px.
- **SC-007**: `npm run build` and `npm run smoke` pass with no change to `shared/` or `server/`.

## Assumptions

- Issues #1–#3 are the complete scope; the unrelated host-side Housie landscape console issue observed during testing is recorded in `verification.md`, not fixed here.
- The existing global reduced-motion rule (`styles/animations.css`) keeps removing animations; this feature adds explicit static fallbacks.
- Candidate art is generated for review and may be replaced by maintainer-supplied art without changing this spec.

## Constitution Compliance

- **Repository and Azure-Ready Hosting**: No deployment, infrastructure, or environment-variable change.
- **Graphics-First Experience**: Glitter, compact tiles, and corrected Housie art are explicit acceptance criteria with reduced-motion and responsive requirements.
- **Velocity and Pragmatic Verification**: Verified with in-browser measurements, two-client checkpoints, `npm run build`, and `npm run smoke`; no new test framework.
- **Platform and Game Decoupling**: Hub tile layout and glitter are platform-owned; the Housie dialog and landscape fix stay inside `client/src/games/housie/`.
- **Server-Authoritative Real-Time Play**: No state or protocol change; the client only presents received calls.
