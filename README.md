# AI Workspace Doctor

Read-only Mac workspace scanner for people using Cursor, Claude Code, Codex, VS Code, and other AI coding tools.

AI coding makes it easy to create projects quickly. On macOS, those projects often end up scattered across Desktop, Documents, Downloads, iCloud Drive, and several workspace folders. Heavy generated directories like `node_modules`, `.next`, `.venv`, `dist`, `build`, `__pycache__`, and noisy `.git` object databases can create sync churn, disk pressure, and migration fear.

AI Workspace Doctor starts with one narrow job:

> Tell you where your AI coding workspace is getting risky, without changing anything.

## What The MVP Does

- Scans common Mac workspace locations, or paths you provide.
- Detects high-signal project and generated directories:
  - `.git`
  - `node_modules`
  - `.next`
  - `.nuxt`
  - `.svelte-kit`
  - `.turbo`
  - `.cache`
  - `.venv`
  - `venv`
  - `dist`
  - `build`
  - `coverage`
  - `__pycache__`
  - `.pytest_cache`
- Estimates detected directory size and file count.
- Flags likely iCloud Desktop/Documents risk.
- Produces a local Markdown or JSON report.

## Safety Model

The current version is intentionally read-only.

- It does not delete files.
- It does not move projects.
- It does not rewrite paths.
- It does not create symlinks.
- It does not upload file names, paths, or contents.
- It does not inspect source file content.

It only reads directory names, file sizes, and basic filesystem metadata needed for a local report.

## Install

Website:

https://terry248.github.io/AI-Workspace-Doctor/

For local development:

```bash
npm install
npm run scan:here
```

Install directly from GitHub:

```bash
npm install -g github:Terry248/AI-Workspace-Doctor
ai-workspace-doctor --path ~/Documents/workspace
```

Install with Homebrew:

```bash
brew tap Terry248/tap
brew install ai-workspace-doctor
ai-workspace-doctor --path ~/Documents/workspace
```

Run directly without installing:

```bash
node ./bin/ai-workspace-doctor.js --path ~/Documents --max-depth 6
```

After publishing, the intended install paths are:

```bash
npm install -g ai-workspace-doctor
ai-workspace-doctor
```

and later:

```bash
brew tap Terry248/tap
brew install ai-workspace-doctor
```

## Usage

Scan common Mac workspace locations:

```bash
ai-workspace-doctor
```

Scan specific paths:

```bash
ai-workspace-doctor --path ~/Desktop --path ~/Documents/workspace
```

Print JSON for automation:

```bash
ai-workspace-doctor --path ~/Documents/workspace --json
```

Write a report:

```bash
ai-workspace-doctor --path ~/Documents/workspace --output workspace-report.md
```

Limit scan depth:

```bash
ai-workspace-doctor --path ~/Documents --max-depth 4
```

## Example Output

```markdown
# AI Workspace Doctor Report

Safety: read-only scan. No files were deleted, moved, rewritten, uploaded, or opened for source-content inspection.

## Summary

- Roots scanned: 1
- Findings: 3
- iCloud/Desktop/Documents risk findings: 2
- Total detected target size: 6.4 GB
- Potentially reclaimable generated data: 5.9 GB
- Severity: 1 high, 2 medium, 0 low
```

## Why This Exists

This is not a general Mac cleaner. It is for one small but painful workflow:

- You use AI coding tools on a Mac.
- Your projects are scattered.
- Some of them live under Desktop/Documents/iCloud.
- Generated folders are eating space.
- You want to clean or migrate things, but you do not want to break old paths.

The free scanner is the trust-building entry point. Paid workflows, if built, should be plan-first, auditable, reversible, and explicit:

- generate a migration plan
- move real projects into a local workspace
- isolate generated caches
- preserve old path entry points
- write rollback logs
- run scheduled checks

## Development

```bash
npm test
npm run scan:here
```

The CLI is written in zero-dependency Node.js ESM so users can inspect what it does easily.

## Roadmap

- Local HTML report.
- More precise iCloud Desktop/Documents detection.
- Migration plan generator that still does not execute changes.
- Dry-run cache cleanup plan.
- Reversible migration executor.
- Homebrew tap.
- Signed macOS app wrapper if demand is proven.

## License

MIT
