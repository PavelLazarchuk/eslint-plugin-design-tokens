import { hasVar, splitTopLevel, tokenizeValue } from './valueTokens';

const SPACING_VALUE = /^-?\d*\.?\d+(px|rem|em)$/i;
const CALL = /^(-?[a-z][a-z0-9-]*)\((.*)\)$/is;
const MATH_FUNCTIONS = new Set(['calc', 'min', 'max', 'clamp']);

export const DEFAULT_SPACING_PROPERTIES = [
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

export function isSpacingValue(value: string): boolean {
    return SPACING_VALUE.test(value.trim());
}

/**
 * The first hardcoded length in a spacing value: each part of a shorthand (`8px 16px`), and the
 * operands of `calc()`, `min()`, `max()` and `clamp()`. A value that uses a `var()` already comes
 * from a token and passes, like it does in every value rule.
 */
export function findSpacing(value: string, isAllowed: (token: string) => boolean): string | null {
    if (hasVar(value)) return null;

    for (const token of tokenizeValue(value)) {
        if (isAllowed(token)) continue;
        if (isSpacingValue(token)) return token;

        const call = CALL.exec(token);
        if (!call || !MATH_FUNCTIONS.has((call[1] as string).toLowerCase())) continue;

        for (const argument of splitTopLevel(call[2] as string, ',')) {
            const found = findSpacing(argument.replace(/[()*/]/g, ' '), isAllowed);
            if (found !== null) return found;
        }
    }

    return null;
}
