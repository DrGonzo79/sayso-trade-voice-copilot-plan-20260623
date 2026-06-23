# PRD — Sayso Technician Voice Copilot

## Objective

Help trade shops close jobs accurately before the technician leaves the site by turning voice narration into reviewed, structured FSM updates.

## ICP

5-50 technician HVAC/plumbing shops with at least one dispatcher/admin, frequent missing notes, and a modern FSM system. Early adopters have an ops lead who already complains about incomplete work orders.

## Jobs To Be Done

- Technician: "When I finish a job, help me update everything without typing."
- Dispatcher/admin: "When I review the board, I need complete job details without calling the tech."
- Owner: "When jobs are done, I want faster invoicing, fewer missed parts, and more follow-up quotes."

## MVP scope

1. Mobile voice capture with one-tap job selection.
2. Noise-tolerant transcription.
3. Structured extraction into:
   - work performed,
   - parts used,
   - parts needed,
   - customer summary,
   - follow-up quote/task,
   - photos referenced.
4. Technician review/edit screen with confidence highlights.
5. Push to one FSM integration or CSV/email fallback.
6. Admin dashboard for review queue and quality metrics.

## Non-goals for MVP

- Full FSM replacement.
- Autonomous invoicing.
- Troubleshooting agent that tells techs how to perform work.
- All trades and all integrations on day one.

## Data model

- Shop: id, name, FSM provider, plan, settings.
- User: id, role, shop_id, trade, permissions.
- Job: id, fsm_job_id, customer alias, address hash, status.
- VoiceSession: id, job_id, user_id, audio_uri, transcript, language, noise_score.
- Extraction: id, session_id, schema_version, fields, confidence, validation_errors.
- Review: id, extraction_id, reviewer_id, edits, approval_status.
- FsmWrite: id, review_id, provider, payload_hash, response, idempotency_key.
- MetricEvent: id, shop_id, event_type, values, created_at.

## AI / model strategy

- Speech-to-text: start with managed transcription that supports custom vocabulary; add trade glossary boost for compressor, capacitor, condensate, P-trap, anode rod, etc.
- Extraction: LLM with strict JSON schema and temperature near zero.
- Validation: deterministic schema checks plus confidence thresholds. Low-confidence fields require technician confirmation.
- Evaluation: golden-set transcripts from pilots, correction-rate tracking, and weekly prompt/model regression tests.

## Success metrics

- 70%+ jobs have complete closeout before tech leaves site.
- 30% reduction in admin callback rate.
- 25% reduction in invoice-ready delay.
- <5% critical extraction correction rate after four pilot weeks.
- 80%+ weekly active technicians in pilot shops.
