---
title: Contributing to the Azure Policy library
description: Commit conventions, release semantics, and validation for EPAC policy changes.
---

## Validate your changes

Run the policy linter with PowerShell 7 and .NET 8 or later:

```powershell
./Scripts/Invoke-PolicyLinter.ps1 -FailOn Error
```

Use Node.js 22.22.2 or later in the 22.x series, or Node.js 24.15.0 or later,
for the release tools:

```sh
npm ci
npm test
printf '%s\n' 'feat(definitions): add a policy' | npm run commitlint
```

Keep both the commits and the pull request title in Conventional Commits
format. The GitHub workflow checks the commits introduced by the pull request,
not the synthetic merge commit. It also checks the title so that the default
squash message is valid. If you edit the final squash message, keep its
Conventional Commit type and any breaking-change marker.

## Choose the release type

* Use `feat` for a new policy, initiative, assignment, or optional parameter.
  This produces a minor release.
* Use `fix` for a policy correction, such as a wrong alias or condition.
  This produces a patch release.
* Use `perf` for a performance improvement. This also produces a patch release.
* Use `docs`, `ci`, `chore`, `ops`, `build`, `refactor`, `style`, or `test`
  for changes that do not need a policy release.
* Add `!` after the type or scope, or add a `BREAKING CHANGE:` footer, when
  consumers must take action. A breaking change produces a major release,
  regardless of its type.

The highest release type among unreleased commits wins. With no existing
release tag, the first qualifying change produces `v1.0.0`. A docs-only or
tooling-only change does not create a tag, changelog commit, or package.

For policy consumers, a breaking change can include:

* Changing an effect to `Deny`, `DeployIfNotExists`, or `Modify`
* Changing the spelling or casing of an allowed effect value
* Removing or renaming a policy or initiative
* Removing a parameter or an allowed value
* Adding a required parameter without a default
* Narrowing permitted locations, resource types, or SKUs

For example:

```text
feat(definitions)!: restrict virtual machine SKUs

BREAKING CHANGE: update assignments to include an approved SKU before deployment.
```

Merge commits preserve the individual commit messages. Squash merges use only
the final squash message for versioning. In particular, preserve `!` in that
message if any squashed change is breaking. Do not squash a mixture of policy
and documentation changes under a `docs` title.

## Consume a release

Download `azure-policy-library-<version>.tar.gz` from the repository's
[GitHub Releases](https://github.com/Insight-Services-APAC/azure-policy-library/releases).
Extract it into a staging directory, review the changelog and assignments,
and use the extracted `Definitions/` with your EPAC deployment process.

The library version identifies a snapshot of the repository. It does not
rewrite the individual policy `metadata.version` fields, deploy resources,
or automatically upgrade existing assignments.
