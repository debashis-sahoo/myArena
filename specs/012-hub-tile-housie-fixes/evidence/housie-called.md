# Evidence: Housie Called Numbers (issue #2)

Two-client checkpoint: one host (1366×768) creates a Housie room, starts the match and draws 30 numbers manually (`DRAW NEXT BALL`); one phone-sized player context per viewport (touch, `isMobile`, 2× DPR) joins and opens **View all**. A number counts as visible only if it is fully inside the viewport and hit-testable at its centre (`document.elementFromPoint`).

## Reproduction (files from before `a6e1f4d`)

The dialog is `position: fixed` inside the Current ball panel (`overflow: hidden`), so the panel clips it. 390×844: only numbers 1–40 visible, the rest hidden behind the next panel (`housie-390x844-dialog-before-a6e1f4d.png`). This matches the screenshot in issue #2. At all viewports `overlayScrolls` was true and the dialog was not attached to `document.body`.

## After `a6e1f4d` only (portal to body)

| Viewport | Dialog | Hidden cells | Close visible | Focus after Esc |
|---|---|---:|---|---|
| 320×568 | 301×309 | 0 | yes | View all |
| 360×640 | 338×343 | 0 | yes | View all |
| 390×844 | 367×369 | 0 | yes | View all |
| 412×915 | 387×387 | 0 | yes | View all |
| 640×360 | 320×327 | 0 | yes | View all |
| 768×1024 | 704×672 | 0 | yes | View all |
| **844×390** | – | – | **no View all, no chips** | – |
| **740×360** | – | – | **no View all, no chips** | – |

At 844×390 the Current ball panel was 318×86, its body 292×40 and the chip region 220×18: no complete chip row fits, so neither chips nor **View all** rendered (`housie-844x390-before-landscape-fix.png`).

## After this feature (`housie.css` min panel height + View-all safety net)

| Viewport | Panel | Recent chips | Clipped chips | Hidden cells | Close visible | Overflow X | Focus after Esc |
|---|---|---:|---:|---:|---|---|---|
| 320×568 | 286×120 | 13 | 0 | 0 | yes | no | View all |
| 390×844 | 356×164 | 17 | 0 | 0 | yes | no | View all |
| 568×320 | 534×74 | 10 | 0 | 0 | yes | no | View all |
| 667×375 | 633×74 | 12 | 0 | 0 | yes | no | View all |
| 720×300 | 266×102 | 3 | 0 | 0 | yes (dialog scrolls) | no | View all |
| 740×360 | 275×125 | 9 | 0 | 0 | yes | no | View all |
| 844×390 | 318×140 | 11 | 0 | 0 | yes | no | View all |
| 1024×768 | 394×212 | 17 | 0 | 0 | yes | no | View all |

Screenshots: `housie-844x390-after-landscape-fix.png`, `housie-844x390-dialog-after.png`, `housie-360x640-dialog-after.png`.

The safety-net button (`.hz-bc-viewall`, shown only when `plan.columns × plan.rows` is 0) was not triggered at any of these viewports; it is a guard for regions smaller than one chip row.

## Observed, out of scope

The host Caller console at 844×390 has a small Recent row (`housie-host-844x390-before.png`). Reserving a 124 px minimum for the right column also gives the host console more room (`housie-host-844x390-after.png`, ball panel 344×108 → 344×162). No host rule or behavior changed.
