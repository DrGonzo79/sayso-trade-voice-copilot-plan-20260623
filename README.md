# Sayso — Trade Voice Copilot Build Plan

Public build-plan repo for the June 23, 2026 Idea of the Day: **Voice copilot for HVAC and plumbing pros**.

Source: https://www.ideabrowser.com/idea/technician-side-voice-copilot-for-field-service-teams-08104acd

## Concept

Sayso is a technician-side voice copilot for HVAC, plumbing, and electrical service teams. A tech narrates the job while their hands are busy; Sayso turns the narration into structured work-order notes, parts requests, customer summaries, follow-up tasks, and photo tags inside the shop's field-service-management system.

## Wedge

Start with small-to-mid HVAC and plumbing shops running ServiceTitan or Jobber where office staff routinely chase techs for missing notes before invoicing. The first paid wedge is **hands-free closeout for one FSM integration**: voice note → structured completion note + parts list + customer-ready summary.

## Core links

- [Prototype](./index.html)
- [Office Hours diagnostic](./docs/OFFICE_HOURS.md)
- [CEO review](./docs/CEO_REVIEW.md)
- [PRD](./docs/PRD.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Roadmap](./docs/ROADMAP.md)
- [GTM](./docs/GTM.md)
- [Risks](./docs/RISKS.md)
- [Research notes](./research/notes.md)

## Why now

- Field-service software demand is growing: the public page showed 49.5K keyword volume and +1607% growth for "field service management software".
- Voice AI is good enough for noisy-field capture, and structured LLM extraction can produce deterministic FSM payloads with review gates.
- Existing FSM systems are powerful but still keyboard-first in the exact moments technicians cannot type.

## Business model

- Starter: $30/tech/month for voice closeout and one integration.
- Pro: $100-300/tech/month for guided troubleshooting, multilingual support, inventory automation, and analytics.
- Expansion: crew dashboards, compliance review, job-quality scorecards, integration packs, and vendor co-marketing.

## Build scope

The repo contains a static prototype and implementation plan, not production code. See `src/README.md` for suggested codebase layout.
