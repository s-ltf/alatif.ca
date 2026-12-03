# Been There, Ate That

Invite-only app for a team to log restaurant receipts, rate dishes and restaurants, and get food suggestions from its own history.

## Local setup
1. `cd been-there-ate-that && pnpm install`
2. `cp .env.example .env.local` and fill in values (never commit it)
3. Create a Supabase project, then `supabase link` and `supabase db push`
4. Add your email to `allowed_emails` (and mark yourself admin in `profiles`)
5. `pnpm dev` and open http://localhost:3000

Scripts: `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm test:e2e`.

See `docs/` for architecture, decisions, progress and phase 2 ideas. Deploy and teammate steps are added as milestones land.
