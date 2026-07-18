# Threat Model

Primary assets: money flows, booking inventory, identity verification data, tickets, user profiles, messages, audit logs, provider secrets.

Key controls: Firebase Auth custom claims, App Check for callable functions, strict Firestore/Storage rules, Secret Manager, provider webhook signatures, idempotency, replay protection, append-only ledger and audit logs, structured logging without sensitive values.

High-risk scenarios: overselling inventory, forged payment webhooks, replayed KYC callbacks, privilege escalation through profile writes, duplicate payouts, ticket QR disclosure, raw identity document retention, accidental secret logging.
