# Gigacatalyst Public Clean-Room Demo

This repository contains an original TypeScript demo for the public concept: customize software to every user with AI. The app is a local personalization workbench with synthetic users, feature flags, UI variant recommendations, feedback loops, and mocked integration payloads.

## Clean-Room Disclaimer

This project is a clean-room public demo. It does not include proprietary code, private data, protected assets, official branding, marketing copy, production integrations, credentials, or access-control bypass logic.

The demo is not a regulated system, security product, production decisioning engine, compliance workflow, or user-profiling service. All users, accounts, events, feedback, and integration payloads are synthetic and local-only.

## What It Shows

- Synthetic user segments with different activation, collaboration, automation, and churn-risk signals.
- Feature flags for workspace layout, assistant density, and feedback cadence.
- Deterministic recommendation logic that maps user context and feedback to UI variants.
- A local dashboard for reviewing recommendations, confidence, segment health, and mock integration payloads.
- A feedback endpoint that updates in-memory demo state without calling external services.
- Mock endpoints under `/mock/*` that return local payload previews only.

## Setup

```bash
npm install
npm run typecheck
npm test
npm run validate
npm run build
npm start
```

Open `http://localhost:4173` after `npm start`.

Use a different port with:

```bash
PORT=5000 npm start
```

## Scripts

- `npm run typecheck`: checks TypeScript types without emitting files.
- `npm test`: builds the project and runs Node tests against compiled JavaScript.
- `npm run validate`: builds the project and validates seed data, recommendations, and mock integrations.
- `npm run build`: compiles TypeScript to `dist/`.
- `npm start`: runs the compiled local web app.
- `npm run dev`: builds and starts the local app.

## Local Endpoints

- `GET /`: dashboard UI.
- `GET /api/state`: full synthetic demo state.
- `POST /api/feedback`: adds synthetic in-memory feedback for a user and variant.
- `GET /mock/analytics/events`: mocked analytics exposure payload.
- `GET /mock/feature-flags/export`: mocked feature-flag export payload.
- `GET /mock/crm/segments`: mocked segment sync payload.

## Seed Data

Synthetic sample data lives in `src/data/seed.ts`. It includes fictional users, accounts, feature flags, analytics events, and feedback records.

## Validation Notes

Validation checks confirm that every synthetic user receives one recommendation per feature flag, confidence values are bounded, mock integration endpoints remain local, and the sample data has unique identifiers.
