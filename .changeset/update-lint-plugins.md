---
'@marcalexiei/eslint-config': major
---

feat!: support the latest typescript-eslint and import-x

- Update peer dependency requirements
  - `typescript-eslint` ➡️ `^8.76.0`
  - `eslint-plugin-import-x` ➡️ `^4.20.3`
- Enable `@typescript-eslint/no-generated-empty-object-type`, `@typescript-eslint/no-unsafe-class-instance-assignment` and `@typescript-eslint/no-unsafe-enum-assignment`
- Enable `import-x/no-self-package-import`
- Replace the deprecated `@typescript-eslint/no-loop-func` with the core `no-loop-func`
- Drop the deprecated `@typescript-eslint/no-restricted-imports`, which had no options and reported nothing
- Move `@eslint-react/kit` and `@typescript-eslint/utils` to `dependencies`: the React config imports them at runtime
