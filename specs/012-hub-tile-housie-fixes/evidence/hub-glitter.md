# Evidence: Hub Tile Glitter (issue #3)

Implementation: `client/src/components/hub/GameCard.tsx` (decorative `span.card-ring` and `span.card-fx` with 12 sparkles) and `client/src/styles/hub.css` (colour wash, sheen, rotating ring).

## Animation counts (`element.getAnimations({ subtree: true })`, running)

| Mode | Hub | Running animations on tiles (all 4) | Sparkles per tile |
|---|---|---:|---:|
| Normal motion | Host, every matrix viewport | 64 | 12 |
| Normal motion | Player, every matrix viewport | 60 | 12 |
| Reduced motion | Host, every matrix viewport | **0** | 12 (static; only first five shown) |
| Reduced motion | Player, every matrix viewport | **0** | 12 (static; only first five shown) |

The count per tile is 12 sparkles + colour wash + sheen + ring = 15, plus the PLAY NOW pulse on host tiles (host 64 = 4 × 16; player 60 = 4 × 15).

## Input safety (1366×768, effects running)

| Mode | Point at the art centre | Point at the action centre | `pointer-events` on ring / fx | `aria-hidden` |
|---|---|---|---|---|
| Host | `IMG` (not an effect layer) | `BUTTON.btn.card-play` | none / none | true / true |
| Player | `IMG` | `DIV.soon-label` | none / none | true / true |

Clicking the art on the host Hub opens the launch dialog (existing flow); clicking it on the player Hub does nothing.

## Visual review

Four frames, 0.9 s apart, of the Housie and Ludo tiles show twinkling multi-colour stars, a colour wash in the game's accent, a diagonal shine sweep, and a rotating rainbow ring around the border. Screenshots: `hub-1920x1080-after.png`, `hub-390x844-after.png`.

## Performance

Only `transform` and `opacity` animate. Total sparkle elements: 48 (4 tiles × 12), under the 12-per-tile limit (FR-009).
