# Architecture

## MVP boundaries

The first milestone is a local operations dashboard, shared data contracts, and provider-neutral integration interfaces. The dashboard must not pretend that agents are running when no execution runtime is connected.

## Components

- **Dashboard:** React + TypeScript + Vite; presents leads, projects, agent status, approvals, and audit events.
- **Orchestrator (planned):** accepts explicit jobs, validates input, assigns work, enforces budgets and permissions, and records outputs.
- **Agent roles:** isolated workers with narrow responsibilities and JSON-compatible input/output contracts.
- **Integrations:** adapters for prospecting, CRM, email, design, hosting, and model providers. Credentials are environment-only.
- **Storage (planned):** SQLite for local MVP; migrations and repository layer before production.

## Delivery stages

1. Dashboard and domain contracts.
2. Persistent lead/project storage and audit log.
3. Human-reviewed prospecting import.
4. Design and site-generation pipeline.
5. Automated QA and preview deployments.
6. Proposal drafting and approval-gated outreach.

## Non-goals for initial MVP

No autonomous bulk outreach, no scraping behind authentication, no payment collection, and no production deployment without an explicit approval.
