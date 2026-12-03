# Architecture

```mermaid
flowchart LR
  C[Browser PWA] -->|server actions / API routes| N[Next.js on Vercel]
  C -->|auth + RLS reads| S[(Supabase: Postgres, Auth, Storage)]
  N --> S
  N -->|receipt image -> structured JSON| A[Anthropic API]
  N -->|Text Search, field-masked| G[Google Places API New]
  V[Vercel Cron] -->|/api/keepalive| N
```
