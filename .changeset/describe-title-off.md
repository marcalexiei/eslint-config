---
'@marcalexiei/eslint-config': patch
---

fix(vitest): turn off `prefer-describe-function-title`

Its autofix rewrites calls that are not `describe`, such as `ruleTester.run(rule.name, rule)`: https://github.com/vitest-dev/eslint-plugin-vitest/issues/1008
