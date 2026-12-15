import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';
import { analyzeCommits } from '@semantic-release/commit-analyzer';
import semanticRelease from 'semantic-release';
import releaseConfig from '../release.config.mjs';
import { prepare, publish } from './policy-release.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const logger = { log() {} };
const nextRelease = { version: '1.2.3', gitTag: 'v1.2.3', notes: '## 1.2.3\n\nPolicy release notes.\n' };
const analyzerOptions = releaseConfig.plugins.find(([name]) => name === '@semantic-release/commit-analyzer')[1];

test('release rules distinguish minor, patch, major, and non-releasing changes', async () => {
    const cases = [
        ['feat(definitions): add a policy', 'minor'],
        ['fix(definitions): correct a policy alias', 'patch'],
        ['perf(definitions): simplify evaluation', 'patch'],
        ['feat(definitions)!: narrow allowed locations', 'major'],
        ['fix(definitions): change parameters\n\nBREAKING CHANGE: remove an assignment parameter', 'major'],
        ['docs: update policy guidance', null],
        ['chore: update release tooling', null],
        ['ci: update workflow', null],
        ['ops: update automation', null],
        ['refactor: reorganize tooling', null],
    ];
    for (const [message, expected] of cases) {
        assert.equal(await analyzeCommits(analyzerOptions, {
            cwd: root,
            commits: [{ hash: 'abc123', message }],
            logger,
        }), expected, message);
    }
    assert.equal(await analyzeCommits(analyzerOptions, {
        cwd: root,
        commits: cases.slice(0, 4).map(([message]) => ({ hash: 'abc123', message })),
        logger,
    }), 'major');
});

test('commitlint accepts conventional types and rejects invalid messages and squash titles', () => {
    const cli = path.join(root, 'node_modules/@commitlint/cli/cli.js');
    for (const message of ['feat(definitions): add a policy', 'fix!: restrict allowed values', 'ops: update automation']) {
        const result = spawnSync(process.execPath, [cli], {
            cwd: root, input: message, encoding: 'utf8',
            env: { ...process.env, COMMITLINT_PR_TITLE: 'true' },
        });
        assert.equal(result.status, 0, result.stdout + result.stderr);
    }
    for (const message of ['Add another policy', 'Merge pull request #12 from feature']) {
        const result = spawnSync(process.execPath, [cli], {
            cwd: root, input: message, encoding: 'utf8',
            env: { ...process.env, COMMITLINT_PR_TITLE: 'true' },
        });
        assert.notEqual(result.status, 0, message);
    }
});

async function fixture(t) {
    const cwd = await mkdtemp(path.join(tmpdir(), 'policy-release-test-'));
    t.after(() => rm(cwd, { recursive: true, force: true }));
    const files = {
        'Definitions/policyDefinitions/Policy with spaces.json': '{"name":"sample"}\n',
        'Definitions/policyAssignments/assignment.jsonc': '// EPAC assignment\n{}\n',
        'Definitions/policySetDefinitions/initiative.json': '{}\n',
        'Definitions/policyExemptions/exemption.jsonc': '{}\n',
        'Definitions/policyStructures/structure.jsonc': '{}\n',
        'Docs/policies/README.md': 'Generated policy catalog\n',
        'CHANGELOG.md': 'Release changelog\n',
        'README.md': 'Policy library\n',
        'LICENSE': 'License\n',
    };
    for (const [name, content] of Object.entries(files)) {
        await mkdir(path.dirname(path.join(cwd, name)), { recursive: true });
        await writeFile(path.join(cwd, name), content);
    }
    const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' });
    git('init', '--initial-branch=main');
    git('config', 'user.name', 'Release Test');
    git('config', 'user.email', 'release@example.com');
    git('add', '.');
    git('commit', '-m', 'feat: add policy fixtures');
    await writeFile(path.join(cwd, 'Definitions/.DS_Store'), 'untracked content');
    return { cwd, files, git };
}

test('archive contains exactly the committed EPAC artifacts, docs, changelog, and license', async (t) => {
    const { cwd, files } = await fixture(t);
    await prepare({}, { cwd, nextRelease, logger });
    const archive = path.join(cwd, 'Output/release/azure-policy-library-1.2.3.tar.gz');
    const entries = execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' })
        .trim().split('\n').filter((entry) => !entry.endsWith('/')).sort();
    assert.deepEqual(entries, Object.keys(files).sort());
    assert.equal(execFileSync('tar', ['-xOzf', archive, 'CHANGELOG.md'], { encoding: 'utf8' }), files['CHANGELOG.md']);
    assert.equal(await readFile(path.join(cwd, 'Output/release/RELEASE_NOTES.md'), 'utf8'), nextRelease.notes);
});

test('packaging fails explicitly if required release documentation is missing', async (t) => {
    const { cwd, git } = await fixture(t);
    git('rm', '-r', 'Docs');
    git('commit', '-m', 'chore: remove documentation fixture');
    await assert.rejects(prepare({}, { cwd, nextRelease, logger }), /Docs\/policies/);
});

test('publish hands the exact version and tag to GitHub Actions', async (t) => {
    const directory = await mkdtemp(path.join(tmpdir(), 'policy-release-output-'));
    t.after(() => rm(directory, { recursive: true, force: true }));
    const output = path.join(directory, 'output');
    await publish({}, { env: { GITHUB_OUTPUT: output }, nextRelease, logger });
    assert.equal(await readFile(output, 'utf8'), 'version=1.2.3\ntag=v1.2.3\n');
});

test('publish fails explicitly when GitHub Actions output is unavailable', async () => {
    await assert.rejects(publish({}, { env: {}, nextRelease, logger }), /GITHUB_OUTPUT is required/);
});

test('semantic-release creates a first release, skips docs-only changes, and publishes a patch', async (t) => {
    const { cwd, git } = await fixture(t);
    const remote = await mkdtemp(path.join(tmpdir(), 'policy-release-remote-'));
    t.after(() => rm(remote, { recursive: true, force: true }));
    execFileSync('git', ['init', '--bare', '--initial-branch=main', remote]);
    git('remote', 'add', 'origin', remote);
    git('push', '--set-upstream', 'origin', 'main');
    const output = path.join(cwd, 'github-output');
    const generatedDoc = 'Docs/policies/policyDefinitions/Generated policy.md';
    await mkdir(path.dirname(path.join(cwd, generatedDoc)), { recursive: true });
    await writeFile(path.join(cwd, generatedDoc), 'New generated policy documentation\n');
    const options = {
        ...releaseConfig,
        ci: false,
        repositoryUrl: pathToFileURL(remote).href,
        plugins: releaseConfig.plugins.map((plugin) => typeof plugin === 'string'
            ? fileURLToPath(new URL('./policy-release.mjs', import.meta.url))
            : plugin),
    };
    const context = {
        cwd,
        env: { PATH: process.env.PATH, HOME: process.env.HOME, GITHUB_OUTPUT: output },
    };

    const first = await semanticRelease(options, context);
    assert.equal(first.nextRelease.version, '1.0.0');
    assert.equal(git('rev-parse', 'v1.0.0').trim(), git('rev-parse', 'HEAD').trim());
    assert.match(git('show', 'v1.0.0:CHANGELOG.md'), /1\.0\.0/);
    assert.equal(git('show', `v1.0.0:${generatedDoc}`), 'New generated policy documentation\n');
    assert.match(git('log', '-1', '--format=%B'), /\[skip ci\]/);
    assert.match(await readFile(output, 'utf8'), /version=1\.0\.0\ntag=v1\.0\.0/);

    await writeFile(path.join(cwd, 'README.md'), 'Updated contributor guidance\n');
    git('add', 'README.md');
    git('commit', '-m', 'docs: update contributor guidance');
    git('push');
    await writeFile(output, '');
    assert.equal(await semanticRelease(options, context), false);
    assert.equal(await readFile(output, 'utf8'), '');
    assert.equal(git('tag', '--list').trim(), 'v1.0.0');

    await writeFile(path.join(cwd, 'Docs/policies/README.md'), 'Updated generated catalog\n');
    await rm(path.join(cwd, generatedDoc));
    git('rm', 'Definitions/policyDefinitions/Policy with spaces.json');
    git('commit', '-m', 'fix: correct the policy fixture');
    git('push');
    const patch = await semanticRelease(options, context);
    assert.equal(patch.nextRelease.version, '1.0.1');
    assert.equal(git('show', 'v1.0.1:Docs/policies/README.md'), 'Updated generated catalog\n');
    assert.equal(git('ls-tree', '-r', '--name-only', 'v1.0.1', '--', generatedDoc), '');
    assert.match(await readFile(output, 'utf8'), /version=1\.0\.1\ntag=v1\.0\.1/);
});
