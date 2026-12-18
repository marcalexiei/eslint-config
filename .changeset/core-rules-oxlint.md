---
'@marcalexiei/eslint-config': major
---

feat(base)!: align the core rules with `@marcalexiei/oxlint-config`

- Enable `accessor-pairs`, `complexity` (30), `func-name-matching`, `id-length`, `logical-assignment-operators`, `max-lines` (500), `max-lines-per-function` (200), `max-statements` (30), `no-div-regex`, `no-implicit-globals`, `no-unexpected-multiline`, `no-unused-labels`, `no-useless-constructor`, `no-warning-comments` and `sort-vars`
- Turn off `max-lines`, `max-lines-per-function` and `max-statements` in test files
- Report `no-alert`, `no-console` and `no-constant-condition` as errors
- Use the default options of `array-callback-return`, `eqeqeq`, `func-names`, `getter-return` and `no-return-assign`
- `new-cap` no longer allows `Immutable.Map`, `Immutable.Set` and `Immutable.List`
- `prefer-destructuring` also applies to assignments
- Enable `@typescript-eslint/no-useless-constructor`
