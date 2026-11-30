# Contract: Housie Called-Number History

Owner: `client/src/games/housie/` (game-local). Governs FR-001 to FR-004.

## Dialog

- Rendered through a portal to `document.body` with the `hz` scope class, so no ancestor `overflow`, `transform`, or containment clips it.
- Overlay is `position: fixed; inset: 0`, honors safe-area insets, and scrolls if the dialog is taller than the viewport.
- Dialog width is `min(94vw, 704px)` (and `min(94vw, 89dvh)` on short landscape); height is capped to the viewport minus safe areas and scrolls internally.
- Shows all 90 numbers; called numbers and the current number keep their existing styling.
- **Close** is always in the first row of the dialog. Escape and overlay click close it; Tab is trapped inside; focus returns to the **View all** trigger.

## Recent-call area (player Current ball panel)

- Capacity derives from the measured region (existing `planRecentCalls`).
- On wide short viewports (`max-height: 520px`, wide layout) the right column reserves at least 124 px for the Current ball panel; Game chat takes the rest.
- With two or more calls, either a complete chip row plus **View all** is shown, or, when no complete row fits, a **View all** button is shown beside "Called N of 90".
- Chips are never clipped; there is no horizontal page overflow.

## Not changed

Wire protocol, call order, host Caller console behavior, claim rules.
