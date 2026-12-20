# Setup: Ant Design

`style` and the semantic `styles` prop are read out of the box. The setup adds antd's CSS variables as the known token namespace.

```js
// eslint.config.js
import designTokens from 'eslint-plugin-design-tokens';

export default [
    ...designTokens.configs['flat/recommended'],
    {
        rules: {
            'design-tokens/no-unknown-token-var': ['warn', { prefixes: ['--ant-'] }],
        },
    },
];
```

## CSS variables

With CSS variables on (`cssVar` in `ConfigProvider`'s `theme`), antd writes its tokens as `--ant-color-primary`, `--ant-padding-lg` and so on. `no-unknown-token-var` does nothing until it knows a namespace; with `--ant-` it reports any other variable:

```jsx
<div style={{ color: 'var(--ant-color-primary)' }} /> // fine
<div style={{ margin: 'var(--gap)' }} />              // reported: --gap
```

If you set your own `cssVar.prefix`, use that instead of `--ant-`. If your design system has its own variables next to antd's, add their prefix to the list.

## What passes and what is reported

```jsx
const { token } = theme.useToken();

<Card style={{ color: token.colorPrimary, padding: token.paddingLG }} /> // fine
<Card styles={{ body: { padding: '24px' } }} />                         // reported: 24px
```

- Values from `theme.useToken()` are expressions and pass.
- `styles` is read slot by slot, so `styles={{ body: { ... }, header: { ... } }}` checks both.
- `ConfigProvider`'s `theme` prop is not read, so `token: { colorPrimary: '#1677ff' }` is where the hardcoded values stay.

## antd-style

In `createStyles`, the `css` templates are checked and plain style objects are not:

```js
const useStyles = createStyles(({ css }) => ({
    box: css`
        padding: 8px; /* reported */
    `,
    card: { padding: '8px' }, // not checked
}));
```

Prefer the `css` form if you want those styles linted.
