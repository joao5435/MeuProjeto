module.exports = {
  env: {
    node: true,
    browser: false,
    es2021: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
  ],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  plugins: ['react'],
  rules: {
    // regras mínimas para o projeto
    'no-unused-vars': 'warn',
    'react/prop-types': 'off',
  },
};