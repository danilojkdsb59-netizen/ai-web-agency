# AI Web Agency

Central workspace for a supervised, multi-agent web agency. The repository starts with the operating model, agent contracts, and a dashboard foundation. External actions (prospecting providers, email, deployment, and AI execution) remain behind adapters and require explicit configuration.

## Status

This is the initial foundation, not a fully autonomous agency. No leads are scraped, no emails are sent, and no client sites are published by default.

## Planned workflow

1. Prospecting discovers candidate businesses from approved sources.
2. Research validates fit and records evidence.
3. Design prepares a brief and visual direction.
4. Frontend and backend build the client project.
5. QA checks functionality, accessibility, responsiveness, and performance.
6. Sales prepares a personalized proposal for human approval.
7. Manager tracks status, costs, and outcomes.

## Repository layout

- `apps/agency-dashboard` — operations dashboard.
- `agents/` — responsibilities and input/output contracts for each role.
- `packages/shared` — shared types and validation.
- `packages/integrations` — provider adapter interfaces.
- `docs/` — architecture, safety, and setup.
- `data/` — local runtime data (not committed).

## Quick start

Requirements: Node.js 20+ and npm 10+.

```bash
npm install
npm run dev
```

The first milestone is a local dashboard and documented agent contracts. Connect providers only after configuring credentials in environment variables; never commit secrets.
