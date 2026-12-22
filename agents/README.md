# Agent contracts

Each agent must declare: purpose, allowed tools, required inputs, output schema, failure states, budget limit, and approval requirements. Agents communicate through versioned task payloads; they do not edit unrelated project files or silently change another agent's scope.

| Agent | Responsibility | Output |
|---|---|---|
| prospecting | Discover candidate businesses from approved sources | Lead candidates with source evidence |
| research | Verify fit and identify website gaps | Qualified lead report |
| designer | Produce brand direction and page specification | Design brief and asset manifest |
| frontend | Implement responsive UI | Source code and preview instructions |
| backend | Implement APIs and data integrations | API contract and implementation |
| qa | Test behavior, accessibility, responsiveness, performance | Reproducible test report |
| sales | Prepare personalized proposals | Draft for human approval |
| manager | Coordinate tasks, deadlines, and dependencies | Project status and audit trail |

No agent is considered active until a real execution adapter is connected and its health is verified.
