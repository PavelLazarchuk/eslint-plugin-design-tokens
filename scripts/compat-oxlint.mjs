import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import plugin from '../dist/index.js';
import { samples } from './compat-samples.mjs';

const pluginPath = fileURLToPath(new URL('../dist/index.js', import.meta.url));

const files = [
    ...samples.map((sample, index) => ({ name: `sample-${index}.jsx`, ...sample })),
    {
        name: 'typed.tsx',
        code: 'type Props = { gap: number };\nexport const Row = (props: Props) => <Box sx={{ color: "#fff" }} {...props} />;',
        expected: ['design-tokens/no-hardcoded-colors'],
    },
];

const dir = mkdtempSync(join(tmpdir(), 'design-tokens-oxlint-'));

function lint(config) {
    const configPath = join(dir, `${config}.oxlintrc.json`);
    writeFileSync(
        configPath,
        JSON.stringify({ jsPlugins: [pluginPath], rules: plugin.configs[config].rules })
    );

    const result = spawnSync(
        'oxlint',
        ['-c', configPath, '--format', 'json', ...files.map(file => file.name)],
        { cwd: dir, encoding: 'utf8' }
    );
    if (result.error) throw result.error;

    try {
        return JSON.parse(result.stdout).diagnostics;
    } catch {
        throw new Error(`Oxlint did not return JSON:\n${result.stdout}\n${result.stderr}`);
    }
}

const toRuleId = code => code.replace(/^design-tokens\((.+)\)$/, 'design-tokens/$1');

try {
    for (const file of files) writeFileSync(join(dir, file.name), file.code);

    for (const [config, severity] of [
        ['recommended', 'warning'],
        ['strict', 'error'],
        ['all', 'error'],
    ]) {
        const diagnostics = lint(config).filter(entry => entry.code.startsWith('design-tokens('));

        for (const file of files) {
            const reported = diagnostics
                .filter(entry => entry.filename === file.name)
                .sort((a, b) => a.labels[0].span.offset - b.labels[0].span.offset);

            assert.deepEqual(
                reported.map(entry => toRuleId(entry.code)),
                file.expected,
                `Oxlint reported ${JSON.stringify(reported)} for ${file.code} under ${config}`
            );
            assert.ok(
                reported.every(entry => entry.severity === severity),
                `Oxlint did not apply the ${config} severity for ${file.code}`
            );
        }
    }

    const { stdout } = spawnSync('oxlint', ['--version'], { encoding: 'utf8' });
    const version = stdout.replace(/^Version:\s*/, '').trim();
    console.log(`Oxlint ${version}: ${files.length} samples reported as expected.`);
} finally {
    rmSync(dir, { recursive: true, force: true });
}
