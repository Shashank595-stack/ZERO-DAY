# Refund Tracker (Next.js)

A single-repo website that shows real-time **Refund Tracking** with stages and ETA.

## Quickstart

```bash
npm install
npm run dev
# open http://localhost:3000
```

Try IDs: `TXN1001`, `TXN1002`, `TXN1003`, `TXN1004`

## Deploy to Vercel
- Push this folder to a GitHub repo
- Import the repo on https://vercel.com
- Deploy (no config needed).

## Customize
- Edit `pages/api/refund/[id].js` to fetch from your DB or PSP.
- UI is in `pages/index.js` and `components/ProgressSteps.jsx`.
