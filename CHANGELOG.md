# eslint-plugin-design-tokens

## 1.7.2

### Patch Changes

- 5a91046: npm audit is clean again: `eslint-doc-generator` pulled in `editorconfig` 3 with a vulnerable `minimatch`, so an override moves `editorconfig` to 4.0.3. Dev tooling only; the published plugin does not change.

## 1.7.1

### Patch Changes

- ed32199: The rules run under Oxlint as a JS plugin, and the README shows how.
  
  - The README's setup section has an `.oxlintrc.json` and an `oxlint.config.ts` that takes its rules from a preset. Oxlint does not read ESLint's preset configs, so the rules are listed rather than extended.
  - CI runs every preset against Oxlint 1.98 on JSX and TSX samples and expects the same reports ESLint gives.
  - The package description and keywords mention Oxlint, so the plugin turns up when you search npm for one.

## 1.7.0

### Minor Changes

- 462d13a: Every rule reads vanilla-extract's `styleVariants`, `globalStyle` and `recipe`, and the object form of `createStyles`.
  
  - `globalStyle(selector, { ... })` is read like `style({ ... })`.
  - `styleVariants({ primary: { ... }, ghost: [base, { ... }] })` reads each variant. With a mapper, `styleVariants(data, mapper)`, it reads what the mapper returns and leaves the data map alone.
  - `recipe` reads `base`, every option of every variant and the `style` of each compound variant. `defaultVariants` and a compound variant's `variants` only name options, so `defaultVariants: { color: 'red' }` is not reported.
  - `createStyles` from antd-style and Mantine 6 reads every slot that is a style object, whether it is given an object or a function of the theme. Its `css` templates were already checked; plain object slots used to pass in silence.
  
  These calls are matched by name, like `css` and `style`, and the import is not resolved. The setup guides for vanilla-extract, Ant Design and Mantine no longer list them as gaps.

## 1.6.1

### Patch Changes

- 33cf9be: Setup guides for each styling stack, linked from the top of the README.

    - `docs/setup/` has a ready-made `eslint.config.js` and a passes/reported walkthrough for MUI, Ant Design, Mantine, styled-components, emotion and vanilla-extract.
    - The MUI guide adds the `sx` shorthands (`p`, `mt`, `px`, `paddingX` and the rest) to `no-hardcoded-spacing`, which does not check them by default.
    - The Ant Design and Mantine guides set `no-unknown-token-var` to the library's own variable namespace, `--ant-` and `--mantine-`.
    - Each guide lists what is not checked yet, so a gap is not mistaken for a clean result: vanilla-extract's `styleVariants`, `globalStyle` and `recipe`, Mantine's style props, and the object form of antd-style's `createStyles`.
    - The README shows the CI status next to the version and download badges.

## 1.6.0

### Minor Changes

- 9cfbed2: `no-hardcoded-spacing` reads inside the value, and every value rule reads both branches of a choice.

    - Every part of a spacing shorthand is checked, so `padding: '8px 16px'` and `padding: '0 16px'` are reported, as are the operands of `calc()`, `min()`, `max()` and `clamp()` (with or without spaces around `*` and `/`). The message names the first hardcoded length found. A value that uses `var()` passes as before.
    - `allowlist` entries in `no-hardcoded-spacing` excuse a single length inside a value, so `allowlist: ['1px']` lets `padding: '1px 0'` through.
    - A style value that picks between literals — `active ? '#f00' : 'blue'`, `custom ?? '#123456'`, `on && '8px'` — is read on every branch in every value rule.
    - In template literals, `/*/` no longer closes the comment it opens, and an interpolation inside a comment no longer hides the declaration around it.

## 1.5.0

### Minor Changes

- b2c0d97: `no-hardcoded-colors` reads inside the value, and knows the modern color syntax.

    - A color is now found **anywhere in a value**, not only when it is the whole of one: `background: 'linear-gradient(#fff, #000)'`, `border-top: '1px solid #ccc'`, `text-shadow`, `filter: drop-shadow(0 0 2px #000)` and `outline` all used to pass in silence. The message names the color it found rather than the value it was hiding in, and a declaration is still reported once however many colors it holds.
    - `oklch()`, `oklab()`, `lab()`, `lch()`, `hwb()`, `color()`, `color-mix()` and `light-dark()` are recognised as colors. `no-hardcoded-borders` and `no-hardcoded-shadows` read the same matcher, so a border or a shadow written in one of them is now read as a border or a shadow too.
    - The fallback in `var(--brand, #fff)` is a hardcoded color and is reported as one. The custom property itself, and a value that only reads custom properties — `color-mix(in oklch, var(--a) 40%, var(--b))` — are left alone as before.
    - `allowlist` is applied token by token, so `allowlist: ['#fff']` excuses the `#fff` in `border: '1px solid #fff'` without excusing the rest of the value.

    A named color is only recognised inside a longer value when the property could hold one, so a font stack ending in `Tan` stays a font stack.

## 1.4.0

### Minor Changes

- 357dbf8: Ship `strict` and `all` configs alongside `recommended`, in both the flat and the legacy form. `strict` is the recommended set as errors; `all` is derived from the plugin's rule list rather than a curated one, so a rule added later turns on with it.

    Every rule now takes two more options: `allowlistPatterns`, which excuses a value matched by any of the patterns, and `ignorePropertyPattern`, which skips a declaration whose property matches — regular expressions for the cases an exact-value list cannot name. `no-unknown-token-var` reads `allowlistPatterns` as variable names, so `['^--ds-']` says what `prefixes: ['--ds-']` says.

    Each rule declares its defaults as `meta.defaultOptions` (ESLint 9+ applies them; the rules merge them themselves on older hosts in the peer range) and marks itself `meta.docs.recommended`, so `eslint --print-config` and tooling that reads rule metadata both see what a rule does before it is configured.

## 1.3.0

### Minor Changes

- a72e649: Add `no-unknown-token-var`, on as `warn` in the recommended config. Every other rule reads `var(--…)` as proof a value came from somewhere; this one checks the name against your design system, once you name it with `prefixes` and `allowlist`. Unconfigured it reports nothing, because there is no way to tell a token from a typo without knowing the namespace.

    Every rule now reads the entry points that previously hid a hardcode. Object forms of the CSS factories — `css({ … })`, vanilla-extract's `style({ … })` — are read like their tagged-template forms, and `keyframes`, `createGlobalStyle` and `injectGlobal` are read like `css`. Styles that follow `styled.div.attrs({ … })` or `.withConfig({ … })` are checked, while the configuration object handed to them is left alone. Every argument of a style call is read, so `styled.div(base, { color: '#fff' })` no longer hides the second object.

    MUI's other two `sx` forms are read as well: `sx={theme => ({ … })}` and `sx={[base, active && { … }]}`, along with the conditional form. A `const` is now followed through `as const` and `satisfies`, and a template literal with nothing interpolated into it (`` color: `#fff` ``) is read as the literal it is.

    Code that previously passed because a hardcode sat in one of these places will start reporting.

## 1.2.0

### Minor Changes

- 9a11329: Add `no-hardcoded-borders`, `no-hardcoded-transitions` and `no-hardcoded-z-index`, all on as `warn` in the recommended config.

    Every rule now reads two more entry points: Ant Design's `styles` slot prop (`<Card styles={{ body: {...} }} />`), and a style object pulled out into a `const` in the same file (`const styles = {...}` next to `sx={styles}`), followed one hop through `const` only. Numeric literals are read alongside strings, so `zIndex: 1300` and `fontWeight: 700` are now reported where they previously slipped through.

    Per-rule documentation moved from the README into `docs/rules/*.md`, generated and checked with `eslint-doc-generator`; `meta.docs.url` now points at the rule's own page.

## 1.1.0

### Minor Changes

- 0511327: Add `no-hardcoded-typography`, `no-hardcoded-shadows` and `no-hardcoded-radius`, all on as `warn` in the recommended config.

    Every rule — the two existing ones included — now also reads the emotion `css` prop (object and tagged-template forms) and standalone `` css`...` `` tagged templates. Code that previously passed because a hardcode sat inside `css` will start reporting.

## 1.0.0

### Major Changes

- Initial release.
- TypeScript support.
- Documentation.
