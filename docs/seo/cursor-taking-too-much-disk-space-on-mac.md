# Cursor Taking Too Much Disk Space on Mac? Start With a Read-Only Workspace Scan

Cursor and other AI coding tools make it easy to create, clone, and regenerate projects quickly. That speed is useful, but it can quietly create a new Mac problem: too many project folders, too many generated directories, and too much uncertainty about what is safe to clean.

The common space users notice first is `node_modules`, but it is rarely the only source.

## Common Space Hotspots

AI coding workspaces often accumulate:

- `node_modules`
- `.next`
- `.nuxt`
- `.svelte-kit`
- `.turbo`
- `.venv`
- `venv`
- `dist`
- `build`
- `coverage`
- `__pycache__`
- `.pytest_cache`
- `.git`

Some of these are generated caches or build outputs. Some are project history. Treating them all as "junk" is risky.

## Why Not Just Delete Everything?

Deleting generated folders can be fine when you understand the project, but it should not be the first step.

Before cleanup, you want to know:

- Where are the large folders?
- Are they under Desktop, Documents, or iCloud Drive?
- Are they tied to a real project?
- Are they likely recoverable from lockfiles or build commands?
- Is `.git` involved?

That is why the first useful tool is a read-only scan, not an automatic cleaner.

## A Safer First Command

AI Workspace Doctor is a small CLI that scans local filesystem metadata and prints a report.

Install with Homebrew:

```bash
brew tap Terry248/tap
brew install ai-workspace-doctor
```

Scan a workspace:

```bash
ai-workspace-doctor --path ~/Documents/workspace
```

The scanner reports detected generated directories, estimated size, file count, severity, and likely Desktop/Documents/iCloud risk.

## Safety Model

The current version does not:

- delete files
- move projects
- rewrite paths
- create symlinks
- upload files
- inspect source file contents

It only checks directory names, file sizes, and basic filesystem metadata.

## What To Do After The Report

Use the report to decide what deserves manual inspection first.

Good early candidates are large generated folders that are clearly tied to package managers or build tools. Be more careful with `.git`, project roots, and anything inside iCloud-synced Desktop or Documents.

The goal is not to make your Mac look clean for one day. The goal is to understand where AI coding tools are creating workspace sprawl before you move or delete anything.

Project: https://github.com/Terry248/AI-Workspace-Doctor
