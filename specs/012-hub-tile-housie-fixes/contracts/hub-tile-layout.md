# Contract: Hub Tile Layout and Glitter

Owner: `client/src/components/hub/GameCard.tsx`, `client/src/styles/hub.css` (platform-owned). Governs FR-005 to FR-010.

## Sizing

- A tile's height comes from its content. The grid does not stretch rows; it is centred vertically in the space left by the header.
- The art region is `width: 100%` with `aspect-ratio` from a per-viewport variable and reserves its size before the image loads.
- The image uses `object-fit: cover`, so no empty band can appear inside the region.

| Viewport class | Layout | Art ratio |
|---|---|---|
| Phone narrower than 360 px, one column | Stacked | 1.3 : 1 |
| Phone portrait 360–699 px, two columns | Stacked | 1 : 1 |
| Tablet portrait 700–1099 px | Stacked, two columns | 1.46 : 1 |
| Landscape up to 1099 px wide | Side by side (art left, text right) | 1 : 1 |
| Desktop 1100 px and wider | Stacked, four columns | 1 : 1 (1.12 : 1 when height ≤ 900 px) |

Art must keep a 15% safe margin on every side. The widest bounded crop is 15.8% top and bottom (1.46 : 1, tablet portrait), so at most the outermost 1% of the frame, which is background glow only, can be trimmed.

## Glitter layer

- Markup: `span.card-fx[aria-hidden]` inside `.card-art` holding at most 12 `i` sparkle elements, plus `::before` (colour wash) and `::after` (sheen) on `.card-art`, and `span.card-ring[aria-hidden]` on the card (a masked, rotating multi-colour ring just inside the border).
- Everything is `pointer-events: none` and sits below the card gloss and badge so text and controls are never covered.
- Only `transform` and `opacity` animate (the ring animates a rotating child under a static mask). Sparkle colour comes from `--accent`, `--accent-2`, and a shared palette; sparkle size is a percentage of the art width.
- Positions and timings are deterministic (no `Math.random`), so renders are stable.

## Reduced motion

`prefers-reduced-motion: reduce` removes all animations (global rule); each sparkle's base style shows a static star (only the first five remain), the ring stays as a static colour border, and the sheen is hidden.

## Unchanged

Host launch, player showcase, active-only catalog, accessible names, neutral fallback art, badge, and 44 px-class touch targets.
