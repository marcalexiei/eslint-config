---
'@marcalexiei/eslint-config': major
---

feat(vitest)!: align the vitest rules with `@marcalexiei/oxlint-config`

- Enable `no-alias-methods`, `no-large-snapshots`, `no-test-prefixes`, `no-test-return-statement`, `prefer-called-times`, `prefer-describe-function-title`, `prefer-snapshot-hint`, `prefer-strict-equal`, `prefer-to-be`, `prefer-to-be-object` and `require-top-level-describe`
- Enable the padding rules, except `padding-around-all` and `padding-around-expect-groups`
- Report `no-focused-tests` as a warning and `warn-todo` as an error
- Allow function `describe` titles in `valid-title`
