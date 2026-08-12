# NeelKavach — Blue Carbon Registry & MRV (Frontend Prototype)

A frontend-only, visual prototype of **NeelKavach**, a blockchain-based Blue Carbon Registry &
MRV system for India's mangrove, seagrass, and salt-marsh restoration — built for SIH 2026
(PSID 25038, Ministry of Earth Sciences / NCCR).

This is a **design prototype**: all data is mocked, no backend, blockchain, or ML model is
connected. It exists to demonstrate the product experience end-to-end.

## Run it

```bash
npm install
npm run dev
```

## What's inside

- **Overview** — landing page with the product pitch and problem framing
- **Coastal Registry** — an interactive map of restoration sites along India's coastline
- **Field Capture App** — a simulated mobile capture + verification flow
- **Verification Pipeline** — the six-stage flow from pre-registration to blockchain recording
- **NCCR Dashboard** — registry-wide stats, charts, verification queue, reputation leaderboard
- **Blockchain Ledger** — smart contract registry and a mock block explorer
- **Credit Marketplace** — browsable verified credit batches with a transparency certificate flow

Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Recharts.
