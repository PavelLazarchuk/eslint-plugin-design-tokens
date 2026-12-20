---
'eslint-plugin-design-tokens': patch
---

Setup guides for each styling stack, linked from the top of the README.

- `docs/setup/` has a ready-made `eslint.config.js` and a passes/reported walkthrough for MUI, Ant Design, Mantine, styled-components, emotion and vanilla-extract.
- The MUI guide adds the `sx` shorthands (`p`, `mt`, `px`, `paddingX` and the rest) to `no-hardcoded-spacing`, which does not check them by default.
- The Ant Design and Mantine guides set `no-unknown-token-var` to the library's own variable namespace, `--ant-` and `--mantine-`.
- Each guide lists what is not checked yet, so a gap is not mistaken for a clean result: vanilla-extract's `styleVariants`, `globalStyle` and `recipe`, Mantine's style props, and the object form of antd-style's `createStyles`.
- The README shows the CI status next to the version and download badges.
