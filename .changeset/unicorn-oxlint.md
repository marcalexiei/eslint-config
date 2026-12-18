---
'@marcalexiei/eslint-config': major
---

feat(base)!: add `eslint-plugin-unicorn` with the rules enabled in `@marcalexiei/oxlint-config`

- Add `eslint-plugin-unicorn` as a peer dependency: `^81.0.2`
- Update peer dependency requirement: `eslint` ➡️ `^10.4.0`
- Require Node.js `^22.13 || >=24`
- Enable the unicorn rules enabled by the oxlint base config, plus `unicorn/import-style` in the React config
- Turn off `unicorn/no-useless-undefined`, which conflicts with `consistent-return` and `array-callback-return`
- Use lowercase hex digits in `unicorn/number-literal-case`, matching Prettier
- Turn off the unicorn rules that typescript-eslint rules already cover in the TypeScript config
- Turn off `no-negated-condition`, handled by `unicorn/no-negated-condition`
- `no-restricted-exports` no longer restricts `default`, which conflicts with `unicorn/prefer-export-from`
- `no-restricted-properties` no longer restricts `isNaN`, `isFinite` and `Math.pow`, handled by `unicorn/prefer-number-properties` and `prefer-exponentiation-operator`
