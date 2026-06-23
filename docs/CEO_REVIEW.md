# CEO Review — Sayso Build Plan

## Premise challenge

The idea is strong because it attacks a real workflow mismatch: field-service systems are record systems, but the technician's work environment is hands-busy and interruption-heavy. The risk is building a generic AI note taker with trade-flavored copy. That would be crushed by FSM incumbents or phone OS voice features.

Decision: position Sayso as **job closeout automation**, not transcription.

## Wedge critique

A multi-FSM, multi-trade launch is too broad. API access, field schemas, and workflows vary. The wedge must be one painful closeout loop.

Decision: initial ICP is HVAC shops using ServiceTitan or Jobber; first MVP supports one integration with an export fallback.

## ICP critique

"Field technicians" is a user segment, not an economic buyer. The buyer is a shop owner/ops manager measuring invoice speed, admin labor, and callbacks.

Decision: GTM copy targets owners/admin pain; UX targets technician speed.

## GTM critique

Trade association partnerships and vendor co-marketing sound attractive but slow. Facebook groups and demo webinars are faster, but require proof from real shops.

Decision: lead with ride-along content, before/after job-closeout videos, and a 30% affiliate/ambassador offer to trade creators or consultants after one winning demo video.

## Economics critique

$29/tech/month is a plausible land price but may be too low if API costs, support, and onboarding are high. The product should monetize shop-level value, not only seats.

Decision: Starter at $29-39/tech/month; Pro at $99/tech/month with a shop minimum; onboarding fee for integrations and templates.

## Moat critique

Voice AI alone is not defensible. Integration approvals and trade-specific extraction improve stickiness but are not permanent. The real moat is accumulated structured job history and workflow trust.

Decision: build repair-history search, parts normalization, and QA analytics early enough to create compounding data value.

## Architecture critique

LLM output into FSM APIs is dangerous without deterministic validation. Hallucinated parts or notes can create operational and legal problems.

Decision: enforce schema validation, confidence scores, technician review, audit logs, rollback, and idempotent API writes.

## Observability critique

The business lives or dies on extraction accuracy and whether admins trust it. Generic app metrics are insufficient.

Decision: track transcript quality, entity extraction accuracy, correction rate, API write failures, closeout time, admin callback rate, invoice delay, and unbilled parts recovered.

## Failure modes

- Techs refuse another app.
- FSM API access is blocked or slow.
- Noisy jobsite audio tanks transcription.
- AI creates wrong notes or parts.
- Buyers see it as nice-to-have productivity instead of cash-flow improvement.

## Improvements applied to artifacts

- Reframed product around job closeout and cash acceleration.
- Added explicit review gates and auditability in PRD/architecture.
- Added concierge pilot and ride-along validation before code-heavy build.
- Added pricing ladder with onboarding and Pro economics.
- Added dashboard KPIs focused on admin callbacks and invoice speed.
