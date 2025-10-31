// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['eslint.config.mjs'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'module',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      // TypeScript
      '@typescript-eslint/no-explicit-any': 'off', // desativa 'any'
      '@typescript-eslint/no-floating-promises': 'warn', // garante promises tratadas
      '@typescript-eslint/no-unsafe-argument': 'warn', // aviso para argumentos inseguros
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unused-vars': 'off',

      // ESLint padrão
      'no-console': 'off', // permite console.log
      'no-empty-function': 'off', // funções vazias não dão erro
      'no-unused-vars': 'off', // desativa regra JS padrão
      'prettier/prettier': 'warn', // integra com prettier
    },
  },
);
