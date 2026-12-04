---
'eslint-plugin-design-tokens': minor
---

`no-hardcoded-spacing` reads inside the value, and every value rule reads both branches of a choice.

- Every part of a spacing shorthand is checked, so `padding: '8px 16px'` and `padding: '0 16px'` are reported, as are the operands of `calc()`, `min()`, `max()` and `clamp()` (with or without spaces around `*` and `/`). The message names the first hardcoded length found. A value that uses `var()` passes as before.
- `allowlist` entries in `no-hardcoded-spacing` excuse a single length inside a value, so `allowlist: ['1px']` lets `padding: '1px 0'` through.
- A style value that picks between literals — `active ? '#f00' : 'blue'`, `custom ?? '#123456'`, `on && '8px'` — is read on every branch in every value rule.
- In template literals, `/*/` no longer closes the comment it opens, and an interpolation inside a comment no longer hides the declaration around it.
