# AGENTS.md — firebim-website

The firebim.org website: Next.js 15 static export, deployed to GitHub Pages on push to `main`. Uses npm.

## Commands

- `npm install`, `npm run dev`: local development
- `npm run build`: rebuilds the ontology registry, then the static site (same as CI)
- `npx next lint`, `npx tsc --noEmit`: run before committing
- `npm run ontologies:prepare` / `npm run ontologies:build`: ontology releases (see [README.md](README.md))

## Branches and pull requests

- Never commit to `main` directly; merging to `main` deploys the live site. Branch from `main` and open a PR back to `main`.
- Branch names, lowercase kebab-case:
  - `feature/<description>`: new pages, content and features
  - `fix/<description>`: bug fixes
  - `chore/<description>`: tooling, dependencies, CI, docs
  - `ontology/<family>-<country>-<version>`: ontology releases, e.g. `ontology/fbo-dk-2026.09.06`
- PR titles use Conventional Commits (`feat: …`, `fix: …`, `chore: …`, `docs: …`).
- The `ci` check must pass before merge.
