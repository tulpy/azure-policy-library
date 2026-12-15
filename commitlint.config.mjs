export default {
    extends: ['@commitlint/config-conventional'],
    defaultIgnores: process.env.COMMITLINT_PR_TITLE !== 'true',
    rules: {
        'type-enum': [
            2,
            'always',
            ['build', 'chore', 'ci', 'docs', 'feat', 'fix', 'ops', 'perf', 'refactor', 'revert', 'style', 'test'],
        ],
    },
};
