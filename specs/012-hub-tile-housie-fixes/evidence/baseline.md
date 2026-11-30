# Baseline: Hub Tile Dead Space (before feature 012)

Captured 2026-11-30 from the committed build (`a6e1f4d`) in local dev, host Hub (`/host`). `art` is the `.card-art` box. The source art is square and was drawn with `object-fit: contain`, so the visible image is `min(art width, art height)` square and the rest of the box is an empty band: vertical when the box is taller than wide (the issue #3 screenshot), horizontal when it is wider than tall.

| Viewport | Card | Art region | Visible image | Empty band |
|---|---|---|---|---|
| 320×568 | 300×340 | 278×194 | 194×194 | 84 px horizontal |
| 390×844 | 180×300 | 160×168 | 160×160 | 8 px vertical |
| 640×360 | 305×300 | 285×205 | 205×205 | 80 px horizontal |
| 844×390 | 407×250 | 228×228 | 228×228 | none |
| 768×1024 | 356×390 | 333×238 | 238×238 | 95 px horizontal |
| 1024×768 | 484×300 | 277×277 | 277×277 | none |
| 1366×768 | 318×436 | 295×276 | 276×276 | 19 px horizontal |
| 1920×1080 | 450×730 | 419×549 | 419×419 | **130 px vertical** |
| 2560×1440 | 520×1089 | 488×906 | 488×488 | **418 px vertical** |

Screenshots: `hub-1920x1080-before.png`, `hub-2560x1440-before.png`, `hub-390x844-before.png`.

Root cause: `.game-card { container-type: size }` made the card height come from stretching grid rows (`minmax(270px, 1fr)` and similar); `.card-art` had `flex: 1 1 auto` with `aspect-ratio: 1` and `min-height`, so the box was stretched while the square image stayed centred with `object-fit: contain`.
