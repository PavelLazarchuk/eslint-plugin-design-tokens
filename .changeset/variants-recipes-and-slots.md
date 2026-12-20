---
'eslint-plugin-design-tokens': minor
---

Every rule reads vanilla-extract's `styleVariants`, `globalStyle` and `recipe`, and the object form of `createStyles`.

- `globalStyle(selector, { ... })` is read like `style({ ... })`.
- `styleVariants({ primary: { ... }, ghost: [base, { ... }] })` reads each variant. With a mapper, `styleVariants(data, mapper)`, it reads what the mapper returns and leaves the data map alone.
- `recipe` reads `base`, every option of every variant and the `style` of each compound variant. `defaultVariants` and a compound variant's `variants` only name options, so `defaultVariants: { color: 'red' }` is not reported.
- `createStyles` from antd-style and Mantine 6 reads every slot that is a style object, whether it is given an object or a function of the theme. Its `css` templates were already checked; plain object slots used to pass in silence.

These calls are matched by name, like `css` and `style`, and the import is not resolved. The setup guides for vanilla-extract, Ant Design and Mantine no longer list them as gaps.
