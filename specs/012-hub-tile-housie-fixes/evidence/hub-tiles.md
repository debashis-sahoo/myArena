# Evidence: Hub Tiles Without Dead Space (issue #3)

Local dev build, host (`/host`) and player (`/`) Hub, normal motion. `dead` = art-region height minus displayed image height (image uses `object-fit: cover`, so it fills the region). `clipped` = title, tagline-area, or action outside its tile.

| Viewport | Card (host) | Art region | Dead gap | Clipped | Overflow X | Page height / viewport |
|---|---|---|---:|---|---|---|
| 320×568 | 288×356 | 267×205 | 0 | no | no | 1731 / 568 (one column, scrolls as before) |
| 390×844 | 180×293 | 160×160 | 0 | no | no | 844 / 844 |
| 640×360 | 305×162 | 142×142 | 0 | no | no | 646 / 360 (side by side, scrolls as before) |
| 844×390 | 407×213 | 191×191 | 0 | no | no | 656 / 390 |
| 768×1024 | 356×389 | 333×228 | 0 | no | no | 1024 / 1024 |
| 1024×768 | 484×252 | 228×228 | 0 | no | no | 796 / 768 |
| 1366×768 | 318×426 | 295×264 | 0 | no | no | 768 / 768 |
| 1920×1080 | 450×601 | 419×419 | 0 | no | no | 1080 / 1080 |
| 2560×1440 | 520×671 | 488×488 | 0 | no | no | 1440 / 1440 |

Player Hub gives the same tile sizes at every viewport with no clipping and no overflow (page height is larger only by the room-code panel).

Before: 1920×1080 art region was 419×549 around a 419×419 image (130 px of empty band) and 488×906 at 2560×1440 (418 px). After: 0 px at both. Tile height shrank from 730 to 601 and from 1089 to 671 px. Screenshots: `hub-1920x1080-before.png` / `-after.png`, `hub-2560x1440-before.png` / `-after.png`, `hub-390x844-before.png` / `-after.png`, `hub-player-844x390-after.png`.

Notes:

- Two-column and ratio rules are in `hub.css`: tablet portrait uses a 1.46:1 art ratio and desktop up to 900 px tall uses 1.12:1 so the page keeps fitting 768×1024 and 1366×768 without extra scrolling. The 1.12:1 crop trims at most 6% top and bottom and the 1.46:1 crop 15.8%; the shipped Housie art keeps a 15% margin, so only outer background glow is trimmed.
- `.game-card` no longer uses `container-type: size`; the landscape side-by-side mode now comes from `@media (orientation: landscape) and (max-width: 1099px)`. 640×360, 844×390, and 1024×768 keep the previous arrangement.
- The player Hub tiles remain non-interactive; the host tiles open the existing launch flow (checked by clicking the art with the effects running).
