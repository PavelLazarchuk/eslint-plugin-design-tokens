# Setup: MUI

`sx`, `style` and `styled()` from `@mui/material/styles` are read out of the box. One thing needs configuring: the `sx` spacing shorthands.

```js
// eslint.config.js
import designTokens from 'eslint-plugin-design-tokens';

const cssSpacing = [
    'margin',
    'margin-top',
    'margin-right',
    'margin-bottom',
    'margin-left',
    'padding',
    'padding-top',
    'padding-right',
    'padding-bottom',
    'padding-left',
    'gap',
    'row-gap',
    'column-gap',
    'top',
    'right',
    'bottom',
    'left',
];

const sxSpacing = [
    'm',
    'mt',
    'mr',
    'mb',
    'ml',
    'mx',
    'my',
    'p',
    'pt',
    'pr',
    'pb',
    'pl',
    'px',
    'py',
    'margin-x',
    'margin-y',
    'padding-x',
    'padding-y',
];

export default [
    ...designTokens.configs['flat/recommended'],
    {
        rules: {
            'design-tokens/no-hardcoded-spacing': [
                'warn',
                { properties: [...cssSpacing, ...sxSpacing] },
            ],
        },
    },
];
```

## Why the shorthands need listing

`no-hardcoded-spacing` checks the CSS properties in its `properties` option, and `p`, `mt`, `px` are not CSS. Without the setup above, `<Box sx={{ p: '8px' }} />` passes. `paddingX` and `marginY` are matched by their kebab-case spelling, `padding-x` and `margin-y`.

`properties` replaces the default list rather than extending it, which is why the CSS properties are repeated.

## What passes and what is reported

```jsx
<Box sx={{ p: 2, mx: 'auto', bgcolor: 'primary.main', color: 'text.secondary' }} /> // fine
<Box sx={{ mt: '12px', bgcolor: '#fff', zIndex: 1300, fontWeight: 700 }} />         // 4 reports
```

- Unitless numbers like `p: 2` and `borderRadius: 2` are theme multipliers, not lengths, and pass.
- Theme paths as strings (`'primary.main'`, `'text.secondary'`) are not color syntax, and pass.
- `theme.spacing(1)`, `theme.palette.*` and any other expression pass.
- `zIndex: 1300` and `fontWeight: 700` are reported; use `theme.zIndex.modal` and `theme.typography.fontWeightBold`.
- `bgcolor` needs no setup: the color rule recognises a color by its syntax under any property name.

`createTheme({ palette: { primary: { main: '#1976d2' } } })` is not read, so the theme definition is where the hardcoded values stay.
