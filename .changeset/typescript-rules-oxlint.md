---
'@marcalexiei/eslint-config': major
---

feat(typescript)!: align the typescript-eslint rules with `@marcalexiei/oxlint-config`

- Enable `ban-tslint-comment`, `consistent-return`, `no-import-type-side-effects`, `no-useless-default-assignment`, `promise-function-async` and `require-array-sort-compare`
- Enable `no-misused-promises`, flagging every union with a promise in conditionals
- Enable `switch-exhaustiveness-check`, accepting a `default` case as exhaustive
- Enable `no-non-null-assertion` and turn off `non-nullable-type-assertion-style`, which conflicts with it
- Turn off `explicit-module-boundary-types`: `explicit-function-return-type` covers it
