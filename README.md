# StatusForge – Prestige Audit One‑Pager (Vite + React + TypeScript + Tailwind)

A plug‑and‑play project for generating a prestige audit one‑pager (mobile‑first) with **Edit / Preview**, **Before/After** tabs, **dual scorecard**, and **Print to PDF**.

## Quick Start
```bash
npm i
npm run dev
# open the URL shown (usually http://localhost:5173)
```

## Build
```bash
npm run build
npm run preview
```

## Customize
- In the UI, click **Edit** to change client name, profession, dates, screenshot URLs, scorecard levels, and sprint items.
- Click **Print / Save PDF** to export a clean PDF (A4).

## Notes
- Fonts are loaded in `index.html` (Inter + Playfair Display).
- Tailwind is pre‑configured; classes like `bg-white/5` require Tailwind v3+ (included).
- This works offline with placeholder image URLs. Replace with your own screenshot links.
