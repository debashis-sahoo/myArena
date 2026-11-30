# Evidence: Housie Hub Thumbnail (issue #1)

## Process

1. Three candidates (A, B, C) were generated in the existing glossy cosmic style, using the Ludo art as the style reference, and saved as 768×768 WebP in `previews/`.
2. Each was rendered in the real tile next to the old art for host desktop (1920×1080), player desktop, host phone (390×844), and player phone: `previews/compare-*.png`.
3. The maintainer chose **A** with the note **"brighter tickets"**.
4. A revision (**A2**, `previews/housie-candidate-a2-brighter.webp`) kept A's composition but made the tickets brighter and more saturated (hot pink, electric blue, lime green, yellow), added a stronger rim light and more colourful glitter, and pulled the subject toward the centre for a wider margin.
5. The approval and its revision note are recorded in `previews/approval.json`; A2 was then copied to `client/public/brand/games/housie.webp`.

## Checks on the shipped asset

| Check | Result |
|---|---|
| Format and size | WebP, 768×768, 252,602 bytes (old art 172,172) |
| Shows several Housie tickets with ticks and crosses | Yes: 4 tickets, 5 crosses, 5 ticks |
| Pen | Yes: red marker across the front ticket, blue pen behind |
| Bingo balls, ball cage, basket | None (visual inspection at 480 px and in the tile) |
| Distinct from Bingo at 160 px | Yes, `housie-art-160px-vs-bingo.png` (tickets with pen versus balls and board) |
| Safe margin | Outer 10% of each edge is about 1% object-like pixels (stars only); 10–15% band 2–7% (outer glow); subject is inside about 15% on every side |
| Tile `width`/`height` attributes | Unchanged (`768`) in `GameCard.tsx` |
| Fallback | Unchanged: `HubArtFallback` still renders on image error |

## In context

- `housie-final-compare-host-desktop.png`: old art, candidate A, shipped A2 in the 1920×1080 tile.
- `housie-final-compare-host-phone.png`: the same at 390×844 at 2× density.
- `housie-tile-all-viewports.png`: shipped art in the tile at 320×568, 390×844, 768×1024, 844×390, 1366×768, 1920×1080 (art region sizes in the labels). Subject stays fully visible at every aspect ratio, including the 1.46:1 tablet crop.
