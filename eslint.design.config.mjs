// Design rules (run with `npm run check:design`). Separate from eslint.config.mjs, which `next lint`
// uses: these rules run only in the Architecture workflow until the existing code passes them.
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: [".next/**", "out/**", "node_modules/**", "public/**"] },
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { "@typescript-eslint": tseslint.plugin },
    rules: {
      "max-lines": ["error", { max: 400, skipBlankLines: true, skipComments: true }],
      "max-lines-per-function": ["error", { max: 120, skipBlankLines: true, skipComments: true }],
      complexity: ["error", { max: 15 }],
      "max-depth": ["error", { max: 4 }],
      "max-params": ["error", { max: 4 }],
      "max-nested-callbacks": ["error", { max: 4 }],
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
);
