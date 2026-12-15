import { execFileSync } from 'node:child_process';
import { appendFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

export async function prepare(_config, { cwd, nextRelease, logger }) {
    const directory = path.join(cwd, 'Output', 'release');
    await mkdir(directory, { recursive: true });
    const archive = path.join(directory, `azure-policy-library-${nextRelease.version}.tar.gz`);

    execFileSync('git', [
        'archive',
        '--format=tar.gz',
        `--output=${archive}`,
        'HEAD',
        'Definitions',
        'Docs/policies',
        'CHANGELOG.md',
        'README.md',
        'LICENSE',
    ], { cwd, stdio: 'pipe' });

    await writeFile(path.join(directory, 'RELEASE_NOTES.md'), nextRelease.notes, 'utf8');
    logger.log('Prepared policy archive %s', archive);
}

export async function publish(_config, { env, nextRelease, logger }) {
    if (!env.GITHUB_OUTPUT) {
        throw new Error('GITHUB_OUTPUT is required to hand the release version to the publishing job.');
    }

    await appendFile(env.GITHUB_OUTPUT, `version=${nextRelease.version}\ntag=${nextRelease.gitTag}\n`, 'utf8');
    logger.log('Release %s is ready for the GitHub publishing job.', nextRelease.gitTag);
}
