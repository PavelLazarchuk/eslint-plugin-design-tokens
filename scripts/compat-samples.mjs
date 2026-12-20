export const samples = [
    {
        code: 'styled.div`color: #fff;`',
        expected: ['design-tokens/no-hardcoded-colors'],
    },
    {
        code: '<Box sx={{ padding: "8px" }} />',
        expected: ['design-tokens/no-hardcoded-spacing'],
    },
    {
        code: 'const styles = { zIndex: 1300 };\n<Box sx={styles} />;',
        expected: ['design-tokens/no-hardcoded-z-index'],
    },
];
