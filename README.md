# Efra Ahsan

Personal site. Vite, React, and plain CSS. No UI framework.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Vercel

Framework preset: **Vite**

| Setting | Value |
| --- | --- |
| Root directory | repository root |
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |

`vercel.json` sets those three fields and rewrites unknown paths to `index.html` so `/work`, `/resume`, and `/writing` resolve. Static files are served first.

Open Graph and canonical URLs use the Vercel host when `VERCEL_URL` is present, and `https://efraahsan-7c5da.firebaseapp.com` for a local build.

## Firebase

`eportfolio/firebase.json` and `eportfolio/.firebaserc` are unchanged. This repo does not deploy to Firebase from the new build. Production hosting stays on the existing Firebase project until someone deploys it on purpose. That config still expects a Create React App `build/` folder, so do not run `firebase deploy` from this branch without pointing `hosting.public` at `dist`.
