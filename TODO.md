# AuntiBEvents Backend Implementation TODO

## Phase 1 — Foundation (current scaffold)
- [x] Firebase workspace, Functions TypeScript project, strict mode, emulator config.
- [x] Modular backend folder structure.
- [x] Shared domain errors, Zod validation helpers, Firestore collection registry and typed converters.
- [x] Firebase claims utilities for roles and permissions.
- [x] Integer minor-unit money utilities and pricing component schema.
- [x] Booking state machine.
- [x] Transactional inventory hold service.
- [x] Payment provider interface and Paystack sandbox adapter.
- [x] Firestore and Storage security rules baseline.
- [x] Unit and emulator-oriented rules tests.

## Phase 2 — Auth, users, admin, audit
- [ ] Complete admin functions for revoke role, remove permission, suspend/reactivate user.
- [ ] Add account disablement handling and retention-policy jobs.
- [ ] Add callable wrappers with production App Check enforcement policy.
- [ ] Add comprehensive audit event taxonomy.

## Phase 3 — Listings, availability, pricing
- [ ] Implement B&B, event, and venue listing services and moderation workflows.
- [ ] Implement room type, ticket tier, venue slot, seasonal rate, and policy management.
- [ ] Add authoritative quote endpoints and promotion validation.
- [ ] Create Cloud Tasks for precise hold expiry.

## Phase 4 — Bookings and payments
- [ ] Implement createBnbBooking, createEventBooking, createVenueBooking with idempotency.
- [ ] Persist payment transactions and attempts.
- [ ] Add Paystack webhook HTTPS function with replay protection and minimal synchronous work.
- [ ] Implement Flutterwave and Hubtel contracts after merchant onboarding details are confirmed.

## Phase 5 — Ledger, refunds, payouts
- [ ] Build immutable ledger write service and balance queries.
- [ ] Add refund policy snapshot calculator and provider refund synchronization.
- [ ] Add payout eligibility and admin approval flows.
- [ ] Add reconciliation jobs and settlement reports.

## Phase 6 — KYC and privacy
- [ ] Implement KYC provider interface adapters for Smile ID, Youverify, Prembly/QoreID, and Appruve.
- [ ] Add webhook handlers with signature verification and sanitized response storage.
- [ ] Add identity asset deletion jobs and legal hold checks.

## Phase 7 — Marketplace operations
- [ ] Implement ticket issue/validate/check-in/transfer/cancel flows with transactional check-in.
- [ ] Implement reviews, messaging, notifications, disputes, calendar sync, search sync, analytics.
- [ ] Add FCM, SMS, and email adapters and Cloud Tasks retry queue.

## Phase 8 — Testing and CI/CD
- [ ] Expand unit test coverage for all domain services.
- [ ] Add Emulator Suite integration tests for concurrent inventory, payments, rules, KYC, refunds, payouts.
- [ ] Configure workload identity federation for dev/staging/prod deploys.
- [ ] Add production manual approval gate.

## Business/legal confirmation required
- [ ] Ghana VAT/tax treatment, invoice wording, refund policy, commission schedules.
- [ ] KYC retention periods and lawful basis for identity processing.
- [ ] Payout minimums, dispute reserve windows, chargeback policy.
- [ ] PSP-specific webhook timestamp header and retry semantics per signed merchant agreement.
