---
'eslint-plugin-design-tokens': patch
---

npm audit is clean again: `eslint-doc-generator` pulled in `editorconfig` 3 with a vulnerable `minimatch`, so an override moves `editorconfig` to 4.0.3. Dev tooling only; the published plugin does not change.
