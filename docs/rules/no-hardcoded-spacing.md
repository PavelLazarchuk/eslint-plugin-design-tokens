# design-tokens/no-hardcoded-spacing

📝 Disallow hardcoded spacing values in style objects and styled-components.

⚠️ This rule _warns_ in the ✅ `recommended` [config](https://github.com/PavelLazarchuk/eslint-plugin-design-tokens#setup).

<!-- end auto-generated rule header -->

Reports a length in `px`, `rem` or `em` on a spacing property: on its own, in any part of a shorthand, or as an operand of `calc()`, `min()`, `max()` or `clamp()`. The first such length is named in the report. A value that uses `var()` passes, as in every value rule.

```jsx
/* ✗ incorrect */
<Box sx={{ padding: '8px' }} />;
<Box sx={{ padding: '0 16px' }} />;
<Box sx={{ margin: 'calc(100% - 13px)' }} />;
styled.div`
    margin-top: 1.5rem;
`;

/* ✓ correct */
<Box sx={{ padding: theme.spacing(1) }} />;
<Box sx={{ p: 2 }} />;
styled.div`
    margin-top: var(--space-4);
`;
```

## Options

| Option                  | Type       | Default                                                                                                                                                |
| ----------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `properties`            | `string[]` | `margin`, `margin-top/right/bottom/left`, `padding`, `padding-top/right/bottom/left`, `gap`, `row-gap`, `column-gap`, `top`, `right`, `bottom`, `left` |
| `allowlist`             | `string[]` | `[]`                                                                                                                                                   |
| `allowlistPatterns`     | `string[]` | `[]`                                                                                                                                                   |
| `ignorePropertyPattern` | `string`   | —                                                                                                                                                      |

`allowlistPatterns` and `ignorePropertyPattern` are read by every rule in this plugin: the first excuses a value that any of the patterns matches, the second skips a declaration whose property matches it. Both are regular expressions written as strings and compiled with the `u` flag, and a property is matched by its CSS spelling — `backgroundColor` in a style object is tested as `background-color`.

`width` and `height` are deliberately left out — fixed sizes are legitimate far more often than fixed margins are. Add them when your system says otherwise:

```js
{
    'design-tokens/no-hardcoded-spacing': [
        'warn',
        { properties: ['margin', 'padding', 'gap', 'width', 'height'], allowlist: ['1px'] },
    ],
}
```

## Notes

Property names are matched in kebab-case, and camelCase keys are normalised before the check — `marginTop` and `'margin-top'` are the same property.

`allowlist` entries excuse a whole value or a single length inside one, so `allowlist: ['1px']` lets `padding: '1px 0'` through.

Unitless values are never reported, so `margin: '0'` and MUI's `sx={{ p: 2 }}` spacing multipliers pass.
