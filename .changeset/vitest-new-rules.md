---
'@marcalexiei/eslint-config': major
---

feat(vitest)!: enable the new `@vitest/eslint-plugin` rules

- Update the `@vitest/eslint-plugin` peer dependency requirement to `^1.6.28`
- Enable `no-unneeded-async-expect-function`, `prefer-called-with`, `prefer-each`, `prefer-equality-matcher`, `prefer-mock-return-shorthand`, `prefer-to-have-been-called-times`, `require-awaited-expect-poll` and `require-hook`
- Leave `prefer-called-once` and `require-test-timeout` off
