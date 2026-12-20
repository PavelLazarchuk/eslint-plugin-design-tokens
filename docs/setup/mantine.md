# Setup: Mantine

The `style` and `styles` props are read out of the box, as objects and as functions of the theme. The setup adds Mantine's CSS variables as the known token namespace.

```js
// eslint.config.js
import designTokens from 'eslint-plugin-design-tokens';

export default [
    ...designTokens.configs['flat/recommended'],
    {
        rules: {
            'design-tokens/no-unknown-token-var': ['warn', { prefixes: ['--mantine-'] }],
        },
    },
];
```

## CSS variables

Mantine writes its theme as `--mantine-color-blue-6`, `--mantine-spacing-md` and so on. With `--mantine-` as the namespace, any other variable is reported:

```jsx
<Box style={{ color: 'var(--mantine-color-blue-6)' }} /> // fine
<Box style={{ margin: 'var(--gap)' }} />                 // reported: --gap
```

If your design system has its own variables next to Mantine's, add their prefix to the list.

## What passes and what is reported

```jsx
<Button style={theme => ({ padding: theme.spacing.md })} />            // fine
<Box style={{ padding: rem(16) }} />                                    // fine
<Button styles={{ root: { padding: '8px' }, label: { color: '#fff' } }} /> // 2 reports
<Button styles={theme => ({ root: { padding: '8px' } })} />            // reported
```

- `styles` is read slot by slot, whether it is an object or a function.
- `rem(16)` and `theme.*` are expressions and pass.
- `createTheme` is not read, so it is where the hardcoded values stay.
- Mantine 6's `createStyles(theme => ({ root: { ... } }))` is read slot by slot, like the `styles` prop.

## Not checked

| Source          | Example                                              |
| --------------- | ---------------------------------------------------- |
| style props     | `<Box p="16px" c="#fff" bg="#000" />`                |
| the `vars` prop | `vars={() => ({ root: { '--button-bg': '#f00' } })}` |
| CSS modules     | `Button.module.css`                                  |

Mantine 7 puts most styling in `.module.css` files, and ESLint does not read CSS. Lint those with a CSS linter; this plugin covers the styles written in JavaScript.
