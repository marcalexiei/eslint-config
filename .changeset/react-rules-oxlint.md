---
'@marcalexiei/eslint-config': major
---

feat(react)!: align the React rules with `@marcalexiei/oxlint-config`

- Enable `react-x/globals`, `react-x/immutability`, `react-x/purity` and `react-x/no-direct-mutation-state`
- Allow named function expressions in `prefer-arrow-callback`, so `memo(function Name() {})` keeps its display name
