# Decisions made without asking

1. **Location of the code.** The session is scoped to the existing `s-ltf/alatif.ca` repo and cannot create another repo, so the app lives in `been-there-ate-that/` on branch `ccr-e721af59-10zcq0`. Split out later: `git subtree split -P been-there-ate-that -b btat && git push <new-repo> btat:main`. CI workflow uses `working-directory`; move it to the repo root when splitting.
2. **shadcn/ui.** The shadcn registry host is blocked in this environment, so `components.json`, `cn()` and components are hand-written in shadcn's style (Radix + cva + Tailwind). Output is compatible with `pnpm dlx shadcn add` later.
3. **Next.js 16 / React 19 / Tailwind 4** (what `create-next-app@latest` installed).
4. **Cloud setup (Section 7).** No Chrome connection and no authenticated CLIs here, so those steps are prepared as docs/migrations but not executed.
5. **Jekyll.** The parent repo is a Jekyll Pages site; `been-there-ate-that/` is excluded in `_config.yml`.
