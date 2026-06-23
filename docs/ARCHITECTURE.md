# Architecture — Sayso

## System overview

Mobile app → API backend → transcription service → structured extraction worker → validation/review → FSM integration adapter → analytics warehouse.

## Components

### Mobile app

- React Native or Swift/Kotlin later if durability demands it.
- Offline-first recording queue for crawl spaces and rural jobs.
- Job picker synced from FSM.
- Push-to-talk and hands-free cue mode.
- Review/edit UI optimized for large buttons and gloves.

### Backend API

- FastAPI or Node/TypeScript API.
- Auth with shop-scoped RBAC.
- Presigned uploads for audio/photos.
- Event-driven jobs for transcription and extraction.

### AI pipeline

1. Audio normalization and chunking.
2. Speech-to-text with speaker/noise metadata.
3. Trade dictionary correction.
4. LLM extraction to strict JSON schema.
5. Deterministic validation and confidence labeling.
6. Human review before FSM write.

### Integration layer

- Provider-specific adapters for ServiceTitan, Jobber, Housecall Pro, and Dynamics 365.
- Idempotency keys for repeat-safe writes.
- Webhook ingestion for job status updates.
- Export fallback: email/CSV/PDF when API approval is pending.

## Security and privacy

- Encrypt audio and transcripts at rest.
- Minimize customer PII in logs.
- Redact phone/email/address fields from analytics events.
- Keep immutable audit logs for every AI-suggested field and human edit.
- Role-based access by shop and job.

## Observability

- Transcription latency and failure rate.
- Extraction validation errors by schema field.
- Technician correction rate.
- FSM API write failures and retries.
- Closeout time from job completed → approved update.
- Admin callbacks per job.

## Scalability

The MVP can run on a managed Postgres + object storage + queue + serverless workers. The integration adapter boundary is the important scaling decision; it prevents one provider's quirks from contaminating the core extraction model.
