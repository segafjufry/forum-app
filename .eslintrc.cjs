module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    'airbnb',
    'airbnb/hooks',
    'plugin:react/jsx-runtime',
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  settings: {
    'import/resolver': {
      node: { extensions: ['.js', '.jsx'] },
    },
  },
  ignorePatterns: [
    'dist',
    'node_modules',
    'storybook-static',
    'coverage',
    '.eslintrc.cjs',
  ],
  rules: {
    // Redux Toolkit memakai Immer, sehingga `state` boleh diubah langsung di reducer.
    'no-param-reassign': ['error', { props: true, ignorePropertyModificationsFor: ['state'] }],
    'import/no-extraneous-dependencies': [
      'error',
      {
        devDependencies: [
          'vite.config.js',
          'cypress.config.js',
          'cypress/**',
          'src/setupTests.js',
          '**/*.test.{js,jsx}',
          '**/*.stories.{js,jsx}',
        ],
      },
    ],
  },
  overrides: [
    {
      // Berkas E2E Cypress memakai global milik Cypress dan Mocha.
      files: ['cypress/**/*.js'],
      env: { mocha: true },
      globals: {
        cy: 'readonly',
        Cypress: 'readonly',
        expect: 'readonly',
      },
    },
    {
      // Berkas pengujian: longgarkan aturan format & spread props untuk helper render.
      files: ['**/*.test.{js,jsx}'],
      rules: {
        'object-curly-newline': 'off',
        'react/jsx-props-no-spreading': 'off',
      },
    },
  ],
};
