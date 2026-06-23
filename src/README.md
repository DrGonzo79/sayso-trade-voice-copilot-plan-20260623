# Suggested Source Layout

This repo is a public plan and static prototype. A production Sayso codebase could start with:

```text
apps/
  mobile/            # React Native technician app
  web/               # Admin dashboard
services/
  api/               # Auth, shops, jobs, review API
  ai-worker/         # Transcription + extraction + validation
  integrations/      # FSM provider adapters
db/
  migrations/
  schema.sql
packages/
  shared-schemas/    # JSON schemas, validation, types
  observability/     # event taxonomy and dashboards
```

Build order:

1. Shared JSON extraction schema.
2. Concierge import/export flow.
3. Technician voice capture.
4. Admin review queue.
5. First FSM adapter.
6. Analytics and QA loop.
