# ADR 0001: Modular Firebase monolith

## Decision
Use a modular monolith in Firebase Functions with bounded contexts under `functions/src/modules` and external provider adapters under `functions/src/adapters`.

## Consequences
Domain logic remains testable and provider-agnostic. A small `index.ts` exports functions without concentrating business logic.
