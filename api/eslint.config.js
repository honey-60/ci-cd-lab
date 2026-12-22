import eslint from '@eslint/js'
import tseslint from 'typescript-eslint'
import globals from 'globals'
import pluginPrettier from 'eslint-plugin-prettier'
import prettier from 'eslint-config-prettier'

const prettierRules = {
  semi: false,
  singleQuote: true,
  trailingComma: 'es5',
  printWidth: 100,
}

export default tseslint.config(
    {
      ignores: ['dist/**', 'node_modules/**', 'coverage/**'],
    },

    eslint.configs.recommended,

    ...tseslint.configs.recommended,

    {
      files: ['**/*.ts'],
      languageOptions: {
        globals: globals.node,
      },
      plugins: {
        prettier: pluginPrettier,
      },
      rules: {
        'prettier/prettier': ['error', prettierRules],
      },
    },

    prettier
)