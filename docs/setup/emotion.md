# Setup: emotion

The `css` prop in every form, `styled` from `@emotion/styled`, `css()` from `@emotion/css`, and `<Global styles>` are read out of the box. The setup keeps the plugin away from the file where your tokens are defined.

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

Replace `src/theme/**` with wherever your theme and global styles live.

## Why the theme folder is excluded

Tokens defined as CSS variables usually sit in a `<Global>` block, and that block is checked like any other:

```jsx
<Global
    styles={css`
        :root {
            --brand: #1677ff; /* reported */
        }
    `}
/>
```

That file is the one place a hardcoded value belongs. The `ignores` above sit inside the plugin's config object, so they turn off only this plugin's rules for those files.

A theme object passed to `ThemeProvider` is not read, so it needs no exclusion.

## What passes and what is reported

```jsx
<div css={theme => ({ padding: theme.space[2] })} /> // fine
<div css={{ color: '#fff' }} />                      // reported
<div css={css`padding: 8px;`} />                     // reported
<div css={[base, { margin: '4px' }]} />              // reported: 4px

const Card = styled.div({ color: '#fff' }, ({ theme }) => ({ padding: '8px' })); // 2 reports
const cls = cx(base, css({ zIndex: 999 }));                                     // reported
```

- The `css` prop is read as an object, a template, an array and a function of the theme.
- Every argument of `styled.div(...)` is read, functions of the theme included.
- `cx()` itself is not read; a `css()` call passed to it is.
- Anything that comes from an expression, `theme.*` or `${...}`, passes.

## CSS variables

If your tokens are CSS variables with a common prefix, turn on `no-unknown-token-var` with it, and any other variable is reported:

```js
{
    rules: {
        'design-tokens/no-unknown-token-var': ['warn', { prefixes: ['--ds-'] }],
    },
}
```
