// @ts-check
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist/', 'node_modules/'] },

  js.configs.recommended,

  // Type-aware rules for TypeScript sources, tests and configs.
  {
    files: ['**/*.{ts,tsx}'],
    extends: [...tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // Plain JS files (this config): Node globals, no type information.
  {
    files: ['**/*.js'],
    languageOptions: { globals: globals.node },
  },

  // Turns off rules that would conflict with Prettier. Keep it last.
  prettier,
);
