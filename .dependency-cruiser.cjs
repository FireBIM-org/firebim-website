/**
 * Import boundaries between the folders in src/ (run with `npm run check:boundaries`).
 *
 *   app (routes, layout)  ->  components  ->  lib  ->  types
 *
 * Nothing imports upwards, and there are no import cycles.
 */
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment: 'Modules that import each other cannot be understood, tested or moved on their own.',
      from: {},
      to: { circular: true },
    },
    {
      name: 'only-app-imports-app',
      severity: 'error',
      comment: 'src/app holds the routes. Code that more than one route uses belongs in src/components or src/lib.',
      from: { path: '^src/', pathNot: '^src/app/' },
      to: { path: '^src/app/' },
    },
    {
      name: 'lib-not-to-ui',
      severity: 'error',
      comment: 'src/lib and src/types hold no React code and must not import it.',
      from: { path: '^src/(lib|types)/' },
      to: { path: '^src/(app|components)/' },
    },
    {
      name: 'types-is-a-leaf',
      severity: 'error',
      comment: 'src/types holds shared types and must not import other app code.',
      from: { path: '^src/types/' },
      to: { path: '^src/', pathNot: '^src/types/' },
    },
    {
      name: 'no-dev-dependencies-in-app-code',
      severity: 'error',
      comment: 'App code must not import a devDependency.',
      from: { path: '^src/' },
      to: { dependencyTypes: ['npm-dev'], dependencyTypesNot: ['type-only'] },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
      mainFields: ['module', 'main', 'types', 'typings'],
    },
  },
};
