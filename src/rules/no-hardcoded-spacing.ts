import { createStyleRule, docsUrl, stringArray } from '../utils/createStyleRule';
import { DEFAULT_SPACING_PROPERTIES, findSpacing } from '../utils/spacingMatchers';

export default createStyleRule({
    description: 'Disallow hardcoded spacing values in style objects and styled-components',
    url: docsUrl('no-hardcoded-spacing'),
    schemaProperties: { allowlist: stringArray, properties: stringArray },
    defaultOptions: { allowlist: [], properties: DEFAULT_SPACING_PROPERTIES },
    messages: {
        hardcodedSpacing:
            'Hardcoded spacing value "{{value}}" for "{{property}}" — use a theme token instead.',
    },
    createChecker(options) {
        const allowlist = new Set(
            (options.allowlist as string[]).map(entry => entry.toLowerCase())
        );
        const properties = new Set(
            (options.properties as string[]).map(entry => entry.toLowerCase())
        );

        const isAllowed = (token: string) => allowlist.has(token.trim().toLowerCase());

        return declaration => {
            const { property, value } = declaration;
            if (!properties.has(property) || isAllowed(value)) return null;

            const found = findSpacing(value, isAllowed);
            return found === null
                ? null
                : { messageId: 'hardcodedSpacing', data: { value: found, property } };
        };
    },
});
