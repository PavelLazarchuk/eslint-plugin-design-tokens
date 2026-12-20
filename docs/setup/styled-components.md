# Setup: styled-components

`styled.<tag>`, `styled(Component)`, `.attrs(...)`, `css`, `keyframes` and `createGlobalStyle` are read out of the box. The setup keeps the plugin away from the file where your tokens are defined.

```js
// eslint.config.js
import designTokens from 'eslint-plugin-design-tokens';

export default [
    ...designTokens.configs['flat/recommended'].map(config => ({
        ...config,
        files: ['src/**/*.{js,jsx,ts,tsx}'],
        ignores: ['src/theme/**'],
    })),
];
```

Replace `src/theme/**` with wherever your theme object and global styles live.

## Why the theme folder is excluded

Tokens defined as CSS variables usually sit in a `createGlobalStyle` block, and that block is checked like any other:

```js
const GlobalStyle = createGlobalStyle`
    :root {
        --color-primary: #1677ff; /* reported */
    }
`;
```

That file is the one place a hardcoded value belongs. The `ignores` above sit inside the plugin's config object, so they turn off only this plugin's rules for those files, not the rest of your lint setup.

A plain theme object passed to `ThemeProvider` is not read, so it needs no exclusion.

## What passes and what is reported

```js
const Button = styled.button`
    color: ${({ theme }) => theme.colors.primary}; /* fine */
    padding: 8px 16px; /* reported: 8px */
    border: 1px solid #ccc; /* reported: border and color */
`;

const Input = styled.input.attrs({ type: 'text' })`
    font-size: 14px; /* reported */
`;
```

- Anything interpolated with `${...}` passes.
- `.attrs(...)` and `.withConfig(...)` arguments are configuration and are not checked; the styles after them are.
- Resets like `margin: 0` in global styles pass.
- `font-family` is not checked by default; turn it on with `checkFontFamily: true` on `no-hardcoded-typography`.
