---
'@marcalexiei/eslint-config': major
---

feat(import)!: align the `import-x` rules with `@marcalexiei/oxlint-config`

- Enable `default`, `namespace`, `exports-last`, `max-dependencies` (30), `no-anonymous-default-export`, `no-named-as-default`, `no-named-as-default-member` and `unambiguous`
- Turn off `default`, `namespace` and `no-named-as-default-member` in the TypeScript config: the compiler checks them
- Turn off `unambiguous` in the TypeScript config: it reports ambient declaration files
- Enable `no-namespace`, except for `zod`
- Drop the `@eslint-react/kit/prefer-namespace-import` rule: React is imported through named imports
- Parse imported `.mts` and `.cts` files with the TypeScript parser
