# Quickstart: Verify Feature 012

```powershell
npm install
npm run dev          # http://localhost:5173 (server on :10000)
```

## Housie called numbers (issue #2)

1. Open `http://localhost:5173/host`, launch Housie, **Play Online**, copy the room link.
2. Open the link in a phone-sized window (390×844, then 844×390, 740×360, 320×568) and **Join room**.
3. As host choose **Start match** and press **DRAW NEXT BALL** at least 30 times.
4. On the player, confirm recent chips and **View all** are visible; open **View all** and confirm all 90 numbers and **Close** are visible; press Escape and confirm focus returns to **View all**.

## Hub tiles (issue #3)

1. Open `/host` and `/` at each matrix viewport: 320×568, 390×844, 640×360, 844×390, 768×1024, 1024×768, 1366×768, 1920×1080, 2560×1440.
2. Confirm no empty band above or below tile art, no clipped text or action, no horizontal overflow.
3. Confirm twinkling sparkles, colour wash, and shine sweep; enable the OS reduced-motion setting and confirm nothing animates.

## Housie thumbnail (issue #1)

Compare `previews/housie-candidate-a|b|c.webp` in `previews/compare-*.png`, choose one, and confirm it is recorded in `previews/approval.json` before `client/public/brand/games/housie.webp` changes.

## Gate

```powershell
npm run build
npm run smoke
```
