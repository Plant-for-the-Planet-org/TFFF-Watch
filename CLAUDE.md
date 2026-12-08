# TFFF Watch

Next.js 15 (App Router) site by Plant-for-the-Planet that tracks Tropical Forest Forever Facility payouts and forest loss per country.

## Conventions

- UI: shadcn/ui (new-york) lives in `src/components/ui/shadcn`; reuse it and the theme tokens in `src/app/globals.css` before writing new styles.
- Each `src/*` folder with a `README.md` states its purpose and planned moves; read it before adding files there.
- Planned refactor: `docs/refactor/`. Follow it when touching data fetching or stores.
- Copy: simple English, short words, no em dash.
- Commits: Conventional Commits with a scope, e.g. `style(home): ...`, `feat(country): ...`.

## Check

Assume `npm run dev` running.
Run `npm run lint` and `npm run build` before pushing. For UI changes, verify in the browser via `.claude/launch.json`.
