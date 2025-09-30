# Deploy to Vercel (Vite + React + Tailwind)

This project is **ready for one‑click deploy** on Vercel.

## Option A — Import from GitHub (recommended)
1. Create a new GitHub repo and push this folder's contents.
2. Go to **Vercel → Add New… → Project → Import Git Repository**.
3. Vercel will auto‑detect **Vite**.
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. That's it.

## Option B — Drag‑and‑Drop (no Git required)
1. Run locally: `npm i` then `npm run build`.
2. Upload the generated `dist/` folder to **Vercel → New Project → Import → "Upload"**.

## Local Development
```bash
npm i
npm run dev
```
Visit http://localhost:5173

## Notes
- `vercel.json` is included so Vercel knows to serve the static SPA from `dist/`.
- If you see "Cannot find package '@vitejs/plugin-react'…" while running locally, run `npm i` first.
- Node version is pinned to `>=18` via `engines` in `package.json`.