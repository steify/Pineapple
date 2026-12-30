/* lint do compilador (npm run lint) */
import ts from '@typescript-eslint/eslint-plugin';
import prettier from 'eslint-plugin-prettier/recommended';

const files = ['src/**/*.ts'];

export default [
  ...ts.configs['flat/recommended'].map((c) => ({ ...c, files })),
  { ...prettier, files },
  {
    files,
    languageOptions: { sourceType: 'module' },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
];
