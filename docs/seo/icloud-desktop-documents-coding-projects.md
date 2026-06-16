# Why iCloud Desktop and Documents Can Be Risky for Coding Projects

iCloud Desktop and Documents is convenient for normal files. Coding projects are different.

A modern project can contain thousands or hundreds of thousands of small files. AI coding tools make this more intense because they encourage fast experiments, generated apps, dependency installs, rebuilds, and duplicated workspaces.

That combination can turn Desktop and Documents sync into a source of friction.

## The Problem Is Not Just Disk Space

The obvious issue is that directories like `node_modules`, `.next`, `.venv`, `dist`, and `build` can take a lot of space.

The less obvious issue is sync churn.

Coding projects often contain:

- many tiny dependency files
- constantly changing build caches
- virtual environments
- generated output
- `.git` object databases
- temporary tool state

When those live under sync-prone locations, a Mac can spend effort tracking changes that do not need to be synced.

## Why `.git` Deserves Special Care

`.git` is not junk. It contains project history and object data.

But `.git` can be noisy under Desktop/Documents sync because Git operations create and update many internal files. The right answer is usually not "delete `.git`"; it is to keep real projects in a local developer workspace that is not being treated like a document folder.

## Why AI Coding Makes This More Common

Before AI coding tools, many developers had a small number of active repositories. With Cursor, Claude Code, Codex, and similar tools, it is easy to create throwaway experiments, clone alternatives, and generate projects in whatever folder happens to be open.

Over time, projects end up scattered across:

- Desktop
- Documents
- Downloads
- iCloud Drive
- `~/workspace`
- `~/Developer`
- tool-specific folders

The mess is not a personal failure. The tooling made creation cheap, but migration and cleanup still feel risky.

## Start With A Read-Only Scan

AI Workspace Doctor scans selected folders and reports likely workspace risks without modifying files.

Install:

```bash
brew tap Terry248/tap
brew install ai-workspace-doctor
```

Scan:

```bash
ai-workspace-doctor --path ~/Documents
```

The current version does not delete, move, rewrite, upload, or inspect source contents.

## A Practical Rule

Use Desktop and Documents for documents. Use a local developer workspace for coding projects.

Before moving anything, generate a report, inspect the biggest risks, and make a migration plan that can be audited and rolled back.

Project: https://github.com/Terry248/AI-Workspace-Doctor
