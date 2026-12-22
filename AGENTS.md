# AGENTS.md — firebim-website

The firebim.org website: Next.js 15 static export, deployed to GitHub Pages on push to `main`. Uses npm.

## Commands

- `npm install`, `npm run dev`: local development
- `npm run build`: rebuilds the ontology registry, then the static site (same as CI)
- `npx next lint`, `npx tsc --noEmit`: run before committing
- `npm run ontologies:prepare` / `npm run ontologies:build`: ontology releases (see [README.md](README.md))
- `npm run check:boundaries`, `npm run check:design`, `npm run check:types-strict`, `npm run check:dead-code`: the
  architecture checks (see below)

## Architecture checks

The Architecture workflow (`.github/workflows/architecture.yml`) runs four checks as separate jobs. They were added
while existing code still breaks some of them, and each becomes a required check once its violations are fixed.
Don't add new violations; fix existing ones in their own PRs.

- Import boundaries (`.dependency-cruiser.cjs`): `src/app` (routes) uses `src/components`, which uses `src/lib`,
  which uses `src/types`. Nothing imports upwards, and there are no import cycles.
- Design rules (`eslint.design.config.mjs`): limits on file and function size, complexity, nesting and parameters;
  no `any`. Separate from `eslint.config.mjs`, which `next lint` uses.
- Strict types (`tsconfig.strict.json`): `tsconfig.json` plus `noUncheckedIndexedAccess`, unused locals and
  parameters, implicit returns and overrides.
- Dead code (`knip.json`): unused files, exports and dependencies.

Fix the code rather than raising a limit or adding an exception. If a rule is wrong, change it in its own PR and say why.

## Branches and pull requests

- Never commit to `main` directly; merging to `main` deploys the live site. Branch from `main` and open a PR back to `main`.
- Branch names, lowercase kebab-case:
  - `feature/<description>`: new pages, content and features
  - `fix/<description>`: bug fixes
  - `chore/<description>`: tooling, dependencies, CI, docs
  - `ontology/<family>-<country>-<version>`: ontology releases, e.g. `ontology/fbo-dk-2026.09.06`
- PR titles use Conventional Commits (`feat: …`, `fix: …`, `chore: …`, `docs: …`).
- The `ci` check must pass before merge.
