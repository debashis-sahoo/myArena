# Contract: Housie Thumbnail Approval Gate

Governs FR-011 to FR-013 (issue #1).

## Required previews

| Preview ID | Mode | Viewport | Required visible state |
|---|---|---|---|
| host-desktop | Host | 1920×1080 | Housie tile with each candidate |
| player-desktop | Player | 1920×1080 | Housie tile with each candidate |
| host-phone | Host | 390×844 | Housie tile with each candidate |
| player-phone | Player | 390×844 | Housie tile with each candidate |

At least three candidate images (`previews/housie-candidate-a|b|c.webp`) and one in-context comparison per preview ID.

## Approval rules

- No change to `client/public/brand/games/housie.webp` before the maintainer's choice is recorded.
- A revision request invalidates only the affected candidate.
- Approval confirms visual direction only; it does not permit gameplay or room changes.

## Approval record (`previews/approval.json`)

`candidateId`, `artifactPath`, `approved`, `reviewedAt`, `notes`.

## Review questions

1. Does the tile show multiple Housie tickets with ticks or crosses and a pen?
2. Is it free of bingo balls, a ball cage, or a basket?
3. Is it distinct from the Bingo tile at 160 px?
4. Does it keep the cosmic glossy Hub style and a 15% safe margin?
