module.exports = {
  parser: 'vue-eslint-parser',
  parserOptions: {
    // 检查 <script> 标签中内容的 parser
    parser: '@typescript-eslint/parser',
    sourceType: 'module',
    ecmaVersion: 2020,
    ecmaFeatures: {
      jsx: true,
    },
  },
  env: {
    browser: true,
    node: true,
  },
  plugins: ['@typescript-eslint'],
  extends: [
    'airbnb-base',
    'plugin:@typescript-eslint/recommended',
    'plugin:import/recommended',
    'plugin:import/typescript',
    'plugin:vue/vue3-recommended',
    'plugin:prettier/recommended',
  ],
  settings: {
    'import/resolver': {
      // ✅ ✅ 【改动 1】：增加 node 配置，让 ESLint 正确识别 ts / vue 文件
      node: {
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.vue', '.json'],
      },
      alias: {
        map: [['@', './src']], // 告诉 ESLint '@' 对应 'src' 目录
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.vue', '.json'],
      },
      // ✅ ✅ 【改动 2】：保持 typescript 项目路径
      typescript: {
        project: './tsconfig.json',
      },
    },
  },
  rules: {
    'prettier/prettier': 1,
    'vue/require-default-prop': 0,
    'vue/singleline-html-element-content-newline': 0,
    'vue/max-attributes-per-line': 0,
    'vue/html-self-closing': 0,
    '@typescript-eslint/no-explicit-any': 0,
    '@typescript-eslint/explicit-module-boundary-types': 0,
    '@typescript-eslint/no-non-null-assertion': 0,
    '@typescript-eslint/no-empty-function': 1,
    '@typescript-eslint/ban-ts-comment': 0,
    'import/extensions': [
      'error',
      'ignorePackages',
      { js: 'never', jsx: 'never', ts: 'never', tsx: 'never', vue: 'always' }, // ✅ 加上 vue
    ],
    'import/no-extraneous-dependencies': 0,
    'import/no-unresolved': [2, { caseSensitive: false }],
    'import/prefer-default-export': 0,
    'import/no-named-as-default': 0,
    'no-underscore-dangle': 0,
    'no-nested-ternary': 0,
    'no-shadow': 0,
    'prefer-template': 1,
    'no-param-reassign': 0,
    'no-plusplus': 0,
    'no-use-before-define': 0,
    'no-restricted-syntax': 0,
    'no-empty': [2, { allowEmptyCatch: true }],
    'no-bitwise': 0,
    'no-return-assign': 0,
    'no-unused-expressions': [
      'error',
      { allowShortCircuit: true, allowTernary: true },
    ],
    'no-continue': 0,
    'import/newline-after-import': 0,
  },
};
