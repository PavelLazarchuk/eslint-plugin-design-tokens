# Setup: vanilla-extract

`style()` is read, selectors and media queries included. Other vanilla-extract APIs are not yet; see the list below before relying on it.

vanilla-extract styles live in `.css.ts` files, so ESLint needs a TypeScript parser for them. The setup uses [`typescript-eslint`](https://typescript-eslint.io), which most TypeScript projects already have:

```js
// eslint.config.js
import tseslint from 'typescript-eslint';
import designTokens from 'eslint-plugin-design-tokens';

export default [
    ...designTokens.configs['flat/recommended'].map(config => ({
        ...config,
        files: ['src/**/*.{ts,tsx}'],
        languageOptions: { parser: tseslint.parser },
    })),
];
```

If your config already sets the parser for `.ts` files, drop `languageOptions`. Check that `files` includes `.css.ts`: a setup that lints only `.tsx` skips every style file.

## What passes and what is reported

```ts
export const button = style({
    padding: vars.space.small, // fine
    color: '#fff', // reported
    selectors: {
        '&:hover': { color: 'red' }, // reported
    },
    '@media': {
        'screen and (min-width: 768px)': { padding: '16px' }, // reported
    },
});

export const card = style([base, { margin: '4px' }]); // reported: 4px
```

- Values from your theme contract, `vars.*`, are expressions and pass.
- `createTheme`, `createGlobalTheme` and `createThemeContract` are not read, so token definitions stay where they are.

## Not checked yet

These are not read, and hardcoded values in them pass:

| API                                                  | Example                                     |
| ---------------------------------------------------- | ------------------------------------------- |
| `styleVariants`                                      | `styleVariants({ sm: { padding: '4px' } })` |
| `globalStyle`                                        | `globalStyle('body', { fontSize: '14px' })` |
| `recipe` from `@vanilla-extract/recipes`             | `recipe({ base: { borderRadius: '6px' } })` |
| `defineProperties` from `@vanilla-extract/sprinkles` | `defineProperties({ properties: { ... } })` |

`defineProperties` is where sprinkles' allowed values are declared, so it holds tokens by design. The other three are a gap, not a decision.
