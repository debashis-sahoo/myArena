# Research: Hub Tile Polish and Housie Called-Number Access

## R1. Why the Hub tiles have dead space

**Finding**: `.game-card` uses `container-type: size`, so its height is given by grid rows (`minmax(270px, 1fr)`), which stretch to fill the viewport. `.card-art` grows (`flex: 1 1 auto`) while the image is a square with `object-fit: contain`, leaving empty bands above and below. Measured before: 419×549 art region with a 419 px image at 1920×1080, and 488×906 at 2560×1440.

**Decision**: Remove size containment and stretching rows; make the art region a fixed-ratio box and let the image `cover` it.

**Alternatives rejected**: (a) cap the row height from the column width with `cqw` and hard-coded text allowances: brittle with larger text sizes. (b) `object-fit: cover` on a stretched region: crops the art by about a quarter at 2560×1440.

## R2. Landscape side-by-side layout

The earlier arrangement used a container query on aspect ratio, which needs size containment. It is replaced by `@media (orientation: landscape) and (max-width: 1099px)`, which selects the same viewports (640×360, 844×390, 1024×768).

## R3. Glitter implementation

CSS only (no canvas or library). Twelve deterministic star elements per tile animate `transform`/`opacity`; a colour wash and sheen are pseudo-elements, and a masked conic-gradient ring rotates just inside the border. The existing global reduced-motion rule disables all animation; explicit base styles give a static fallback.

## R4. Housie called numbers (issue #2)

**Reproduced** with the pre-`a6e1f4d` files: the fixed dialog was trapped by the Current ball panel (only numbers 1–40 visible), matching the report. `a6e1f4d` (portal to `document.body`) fixes portrait and short landscape widths up to 667 px. **Still broken** at 844×390 and 740×360: the Current ball panel is about 86 px tall, no chip row fits and no **View all** is rendered. Fix: reserve a minimum panel height on short wide viewports and add a **View all** safety net.

## R5. Thumbnail candidates

Three candidates were generated in the existing cosmic glossy style from the Ludo art as a style reference: A (fanned tickets with a red pen), B (hero ticket with many crosses and ticks plus two pens), C (cascade of six tickets with three pens). Each is judged in the real tile before approval.
