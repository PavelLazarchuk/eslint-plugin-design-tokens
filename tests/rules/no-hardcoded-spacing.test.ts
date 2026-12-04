import rule from '../../src/rules/no-hardcoded-spacing';
import { ruleTester } from '../ruleTester';

ruleTester.run('no-hardcoded-spacing', rule, {
    valid: [
        '<Box sx={{ padding: "var(--space-2) var(--space-4)" }} />',
        '<Box sx={{ margin: "calc(100% - var(--gutter))" }} />',
        '<Box sx={{ margin: "var(--space, 8px)" }} />',
        '<Box sx={{ padding: "env(safe-area-inset-top, 20px)" }} />',
        { code: '<Box sx={{ padding: "8px 16px" }} />', options: [{ allowlist: ['8px', '16px'] }] },
        // Theme tokens are expressions, not literals.
        '<Box sx={{ padding: theme.spacing(2) }} />',
        'styled.div`margin: ${theme.spacing(2)};`',
        'styled(Button)(({ theme }) => ({ gap: theme.spacing(1) }))',

        // Unitless and token-shaped values.
        '<Box sx={{ margin: "0" }} />',
        '<Box sx={{ padding: "var(--space-2)" }} />',
        '<Box sx={{ marginTop: "auto" }} />',
        '<Box sx={{ padding: 8 }} />',
        '<Box sx={{ p: 2 }} />',
        '<Box sx={undeclaredStyles} />',

        // Not a spacing property by default.
        '<Box sx={{ width: "240px" }} />',
        '<Box sx={{ fontSize: "16px" }} />',
        'styled.div`border-radius: 4px;`',

        {
            code: '<Box sx={{ padding: "8px" }} />',
            options: [{ allowlist: ['8px'] }],
        },
        {
            code: '<Box sx={{ padding: "8px" }} />',
            options: [{ properties: ['margin'] }],
        },

        // Not a target prop or a target call.
        'let styles = { padding: "8px" }; <Box sx={styles} />;',
        'import styles from "./styles"; <Box sx={styles} />;',
        'const styles = makeStyles({ padding: "8px" }); <Box sx={styles} />;',
        '<Box sx={{ ...styles }} />',

        '<Box data-padding="8px" />',
        'notStyled.div`padding: 8px;`',
    ],
    invalid: [
        ...[
            ['<Box sx={{ padding: "8px 16px" }} />', '8px'],
            ['<Box sx={{ padding: "0 16px" }} />', '16px'],
            ['<Box sx={{ margin: "calc(100% - 13px)" }} />', '13px'],
            ['<Box sx={{ margin: "clamp(1rem, 2vw, 24px)" }} />', '1rem'],
            ['<Box sx={{ margin: "calc(8px*2)" }} />', '8px'],
            ['<Box sx={{ margin: "calc(-1*4px)" }} />', '4px'],
            ['styled.div`padding: 8px 16px;`', '8px'],
        ].map(([code, value]) => ({
            code: code as string,
            errors: [
                {
                    messageId: 'hardcodedSpacing' as const,
                    data: { value, property: code!.includes('margin') ? 'margin' : 'padding' },
                },
            ],
        })),
        {
            code: 'styled.div`padding: 8px /* ${a} */; margin: 4px;`',
            errors: [
                { messageId: 'hardcodedSpacing', data: { value: '8px', property: 'padding' } },
                { messageId: 'hardcodedSpacing', data: { value: '4px', property: 'margin' } },
            ],
        },
        {
            code: '<Box sx={{ padding: on ? "8px" : "16px", margin: x ?? "4px" }} />',
            errors: [
                { messageId: 'hardcodedSpacing', data: { value: '8px', property: 'padding' } },
                { messageId: 'hardcodedSpacing', data: { value: '16px', property: 'padding' } },
                { messageId: 'hardcodedSpacing', data: { value: '4px', property: 'margin' } },
            ],
        },
        {
            code: '<Box sx={{ padding: "8px" }} />',
            errors: [
                { messageId: 'hardcodedSpacing', data: { value: '8px', property: 'padding' } },
            ],
        },
        {
            code: '<Box style={{ marginTop: "1.5rem" }} />',
            errors: [
                {
                    messageId: 'hardcodedSpacing',
                    data: { value: '1.5rem', property: 'margin-top' },
                },
            ],
        },
        {
            code: '<Box sx={{ top: "-2px", columnGap: "0.5em" }} />',
            errors: [{ messageId: 'hardcodedSpacing' }, { messageId: 'hardcodedSpacing' }],
        },
        {
            code: 'styled.div`\n  margin: 16px;\n  padding: ${p};\n`',
            errors: [
                { messageId: 'hardcodedSpacing', line: 2, column: 3, endLine: 2, endColumn: 15 },
            ],
        },
        {
            code: 'styled(Button)({ gap: "4px" })',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: '<div css={{ padding: "8px" }} />',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: '<div css={css`padding: 8px;`} />',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: 'css`padding: 8px;`',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: 'const styles = { padding: "8px" }; <Box sx={styles} />;',
            errors: [
                {
                    messageId: 'hardcodedSpacing',
                    data: { value: '8px', property: 'padding' },
                    column: 18,
                },
            ],
        },
        {
            code: 'const styles = { padding: "8px" }; <Box sx={styles} />; <Card style={styles} />;',
            errors: [{ messageId: 'hardcodedSpacing', column: 18 }],
        },
        {
            code: 'const outer = { gap: "4px" }; function App() { return <Box sx={outer} />; }',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: 'const styles = { margin: "8px" }; const A = styled.div(styles);',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: 'const styles = { margin: "8px" }; const A = styled.div(() => styles);',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: 'const styles = { padding: "8px" }; <div css={styles} />;',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: '<Card styles={{ body: { padding: "8px" } }} />',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            // CSS units are case-insensitive.
            code: '<Box sx={{ padding: "8PX" }} />',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: 'styled.div(({ theme }) => ({ "@media (min-width: 600px)": { left: "12px" } }))',
            errors: [{ messageId: 'hardcodedSpacing' }],
        },
        {
            code: '<Box sx={{ width: "240px" }} />',
            options: [{ properties: ['width'] }],
            errors: [
                { messageId: 'hardcodedSpacing', data: { value: '240px', property: 'width' } },
            ],
        },
    ],
});
