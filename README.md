# Azure Policy Library for EPAC

This repository contains custom Azure Policy templates organized for use with
Enterprise Policy as Code (EPAC). GitHub Actions and Azure Pipelines run the
Azure Policy Linter against Azure Policy Definitions and Initiatives and includes automated
documentation generation using Markdown.

The library of Azure Policy artefacts in this repository includes policy definitions, policy assignments, and policy set definitions (initiatives). The contents can be cherry-picked and used to complement the [Enterprise Policy as Code](https://github.com/Azure/enterprise-azure-policy-as-code) repository. This repository should not be cloned or deployed directly into a customer's environment.

The diagram below illustrates where the contents of this repository fit within the overall Enterprise Policy as Code workflow.

![EPAC Workflow](./Docs/images/epac-workflow.png)

Further details on integration of ALZ and AMBA policies with the Enterprise Policy as Code workflow can be found in the [Integrating EPAC with the Azure Landing Zones Library](https://azure.github.io/enterprise-azure-policy-as-code/integrating-with-alz-library/).

## Repository Structure

* `.github/workflows/azure-policy-linter.yml` defines triggers and orchestrates
   the GitHub Actions workflows.
* `.github/workflows/commit.yml`, `lint.yml`, `release.yml`, and `publish.yml`
   contain reusable workflows for commit validation, policy linting, release
   versioning, and GitHub Release publishing.
* `Definitions/policyDefinitions/Custom/` contains policy definitions grouped by
  area, including Governance, Monitoring, Network, SQL, and Security Center.
* `Definitions/policyAssignments/Custom/` contains custom policy assignments.
* `Definitions/policySetDefinitions/Custom/` contains initiatives, including
  governance and Azure Update Manager initiatives.
* No custom policy exemptions are currently checked in.
* `Definitions/policyStructures/` contains an example tenant policy structure used by
  EPAC.
* `Scripts/Invoke-PolicyLinter.ps1` runs the Azure Policy Linter, writes JSON and
  Markdown reports, and applies a configurable severity gate.
* [release.config.mjs](./release.config.mjs) configures policy versioning,
  generated documentation commits, and changelog generation.
* [CONTRIBUTING.md](./CONTRIBUTING.md) describes commit messages and policy
  breaking changes.

Values containing `REPLACE_WITH_` in assignments and policy structures are
examples and must be replaced with actual resource names or IDs before use.
Where present, `_deployed_by_insight` is a boolean metadata marker; its absence
means the artifact is not explicitly marked.
Before enabling `Deny` for the subscription and management-group naming
policies, validate their evaluation behavior in a nonproduction tenant.

## Run the Linter

Use PowerShell 7 and .NET 8 or later. The wrapper installs the linter .NET tool
when it is not already available. The linter targets .NET 8, so the wrapper
lets it roll forward when only a newer runtime is installed. From the
repository root, run:

```powershell
./Scripts/Invoke-PolicyLinter.ps1
```

By default, the script checks `Definitions/policyDefinitions/` and fails when
it finds a Warning or Error. Use `-FailOn` to change the threshold, or
`-ExcludeRule` for a reviewed rule whose findings should remain reported but
not block the run.

```powershell
./Scripts/Invoke-PolicyLinter.ps1 -FailOn Error
./Scripts/Invoke-PolicyLinter.ps1 -FailOn None
./Scripts/Invoke-PolicyLinter.ps1 -ExcludeRule field-alias-unavailable-in-old-api-versions
```

The default reports are written to `Output/lint/policy-lint-results.json` and
`Output/lint/policy-lint-summary.md`.

## Continuous Integration

Both workflows run on pushes to `main` and pull requests targeting `main`.
GitHub Actions also supports manual runs. They lint only
`Definitions/policyDefinitions/`; no Azure credentials are required.

GitHub Actions uses .NET SDK 10 and fails on Error findings by default. Manual
runs can set `lintFailOn` to `Error`, `Warning`, `Informational`, or `None`, and
can provide comma-separated `lintExcludeRules`.

Azure Pipelines also fails on Error findings by default. Its
`lintFailOn` and `lintExcludeRules` parameters can be set when queuing a run.

Both workflows pin the linter to version 0.11.1 so that a new linter release
cannot change the gate unreviewed. To upgrade, change the version in
`.github/workflows/lint.yml` and `.azdo/templates/lint.yml` together.

Both workflows publish the generated lint summary and results when available.
Excluded findings remain in the reports but do not fail the severity gate.

GitHub pull requests also run commitlint against the introduced commits and
the pull request title. Conventional Commits determine the next release
version after merging. Azure Pipelines remains a lint-only workflow.

## Versioned GitHub Releases

The GitHub workflow adapts the release flow from
[How to version Azure Policy releases with EPAC and semantic-release](https://www.idontlikeai.dev/how-to-version-azure-policy-releases-with-epac-and-semantic-release/).
It uses GitHub Releases instead of Azure Artifacts Universal Packages.
Nothing is published to npm, and no Azure credentials are required.

After a push to `main` passes the policy linter, the workflow:

1. Checks the release tooling with its Node.js tests.
2. Regenerates policy and initiative documentation under `Docs/policies/`
   with AzurePolicyDocs.Cli 1.0.1. Assignments, exemptions, and structures
   are packaged but are not inputs to this documentation tool.
3. Uses semantic-release to determine the next version from commits since
   the previous release tag.
4. Updates `CHANGELOG.md` and commits it with generated documentation to
   `main`. The commit includes `[skip ci]` to avoid another workflow run.
5. Archives that commit's `Definitions/`, `Docs/policies/`, `CHANGELOG.md`,
   `README.md`, and `LICENSE`, then pushes a matching `v<version>` tag.
6. Stages the archive and release notes as a versioned workflow artifact.
   A separate job publishes `azure-policy-library-<version>.tar.gz` on
   GitHub Releases.

Only qualifying changes create a release. Documentation-only and tooling-only
changes do not produce a new package. Manual workflow runs remain lint-only,
including when you change the lint severity or excluded rules.

Release versioning is serialized, and an in-progress release is not cancelled.
Each run checks out its triggering commit, not an unvalidated newer `main`.
If the branch has advanced before semantic-release runs, it skips that stale
commit; the newer push's workflow handles the release.

### Repository setup

Configure the following GitHub settings before relying on releases:

1. Require `Lint policy definitions` and `Check commit messages` to pass for
   pull requests targeting `main`. Do not path-filter these required checks.
2. Keep merge commits, or ensure squash merges retain a Conventional Commit
   title and any breaking-change marker in the final squash message.
3. Allow GitHub Actions to create releases and tags. Write access is requested
   only by the versioning and publishing jobs; pull request jobs have read-only
   repository access and do not receive release credentials.
4. If branch protection requires pull requests or restricts pushes, create a
   dedicated bot token with repository Contents read/write permission and save
   it as the Actions secret `RELEASE_TOKEN`. The bot must be explicitly allowed
   to push the changelog/docs commit through the applicable branch rules.
   Account for tag rules and semantic-release's Git notes as well. The standard
   `GITHUB_TOKEN` cannot bypass protected-branch rules merely because it has
   `contents: write`.

Without `RELEASE_TOKEN`, versioning uses `GITHUB_TOKEN`. This works only when
the repository rules allow that identity to push to `main` and create tags.
Do not disable protections for contributors to accommodate the bot. No remote
settings are changed by these repository files.

The first qualifying release is `v1.0.0` when no prior matching release tag
exists. Use Node.js 24.15.0, as in CI, to install the pinned tools with `npm ci`.
Commit [package-lock.json](./package-lock.json) whenever dependencies change.

### Retry a failed publication

If `Publish policy package` fails after versioning and staging succeeded,
use GitHub Actions **Re-run failed jobs**. The publish job downloads the same
versioned artifact instead of calculating a new version. If a release or draft
already exists, it replaces that version's archive and completes publication.

Do not rerun every job to recover an upload: semantic-release will find the
existing tag and will not create the same version again. If staging itself
failed after tagging, recover the archive from the tagged commit and publish
that existing tag manually. A new version requires a new qualifying commit.
