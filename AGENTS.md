# AGENTS.md — firebim-website

The firebim.org website: Next.js 15 static export, deployed to GitHub Pages on push to `main`. Uses npm.

## Commands

- `npm install`, `npm run dev`: local development
- `npm run build`: rebuilds the ontology registry, then the static site (same as CI)
- `npx next lint`, `npx tsc --noEmit`: run before committing
- `npm run ontologies:prepare` / `npm run ontologies:build`: ontology releases (see [README.md](README.md))
