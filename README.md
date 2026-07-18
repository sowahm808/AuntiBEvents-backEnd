# AuntiBEvents Backend

Firebase and Google Cloud backend scaffold for a Ghana-focused marketplace covering event tickets, B&B stays, venue rentals, payments, KYC, payouts, reviews, messaging, moderation, and analytics.

## Stack

- Firebase Functions v2 on Node.js 22 with strict TypeScript
- Firebase Auth, Firestore, Cloud Storage, FCM, App Check, Emulator Suite
- Google Secret Manager, Cloud Scheduler, Cloud Tasks, Pub/Sub ready architecture
- Zod validation, Vitest, ESLint, Prettier, GitHub Actions

## Layout

Business logic is organized as a modular monolith under `functions/src/modules`, shared platform code is under `functions/src/shared`, and provider integrations live under `functions/src/adapters`. The root `index.ts` only wires exported functions.

## Security posture

- Trusted roles and permissions live in Firebase Custom Claims, not client-writable profile fields.
- Firestore and Storage rules reject client writes to financial, audit, inventory, KYC, booking, and trusted status data.
- Money values use integer minor units and `GHS` currency.
- Payment providers are behind an interface; Paystack webhook signatures are verified over raw bodies.
- Audit logs are append-only from backend code only.

## Local development

```bash
npm install
npm --prefix functions install
npm --prefix functions run build
npm --prefix functions test
firebase emulators:start
```

## Secrets

Copy `.env.example` for local names only. Store real values in Google Secret Manager and never commit service-account keys or raw provider credentials.
