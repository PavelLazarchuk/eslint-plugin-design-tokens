# Setup: vanilla-extract

`style`, `styleVariants`, `globalStyle` and `recipe` from `@vanilla-extract/recipes` are read, selectors and media queries included.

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

export const tone = styleVariants({
    primary: { color: vars.color.brand }, // fine
    danger: { color: '#d00' }, // reported
});

globalStyle('body', { fontSize: '14px' }); // reported

export const chip = recipe({
    base: { borderRadius: '6px' }, // reported
    variants: {
        size: { sm: { padding: '4px' } }, // reported
    },
    compoundVariants: [{ variants: { size: 'sm' }, style: { margin: '2px' } }], // reported: 2px
    defaultVariants: { size: 'sm' }, // not a style, not read
});
```

- Values from your theme contract, `vars.*`, are expressions and pass.
- `styleVariants(data, mapper)` reads what `mapper` returns, not the data map.
- `createTheme`, `createGlobalTheme` and `createThemeContract` are not read, so token definitions stay where they are.
- `defineProperties` from `@vanilla-extract/sprinkles` is not read either: it is where sprinkles' allowed values are declared, so it holds tokens by design.
