---
'eslint-plugin-design-tokens': patch
---

The rules run under Oxlint as a JS plugin, and the README shows how.

- The README's setup section has an `.oxlintrc.json` and an `oxlint.config.ts` that takes its rules from a preset. Oxlint does not read ESLint's preset configs, so the rules are listed rather than extended.
- CI runs every preset against Oxlint 1.98 on JSX and TSX samples and expects the same reports ESLint gives.
- The package description and keywords mention Oxlint, so the plugin turns up when you search npm for one.
