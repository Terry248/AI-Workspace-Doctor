# AI Workspace Doctor

Read-only Mac workspace scanner for developers using Cursor, Claude Code, Codex, VS Code, and other AI coding tools.

## Install

```bash
brew tap Terry248/tap
brew install ai-workspace-doctor
ai-workspace-doctor --path ~/Documents/workspace
```

Alternative:

```bash
npm install -g github:Terry248/AI-Workspace-Doctor
ai-workspace-doctor --path ~/Documents/workspace
```

## What It Checks

- AI coding projects scattered under Desktop, Documents, Downloads, and iCloud Drive.
- Generated folders such as `node_modules`, `.next`, `.venv`, `dist`, `build`, and `__pycache__`.
- Noisy `.git` directories in sync-prone locations.
- Estimated size, file count, severity, and likely iCloud/Desktop/Documents risk.

## Safety

The current version is read-only.

- No deletes.
- No moves.
- No path rewrites.
- No symlinks.
- No uploads.
- No source-content inspection.

It only reads directory names, file sizes, and basic filesystem metadata for a local report.

## Links

- GitHub: https://github.com/Terry248/AI-Workspace-Doctor
- Release: https://github.com/Terry248/AI-Workspace-Doctor/releases/tag/v0.1.0
- Homebrew tap: https://github.com/Terry248/homebrew-tap
- Feedback: https://github.com/Terry248/AI-Workspace-Doctor/issues/1

## Articles

- [Cursor taking too much disk space on Mac? Start with a read-only workspace scan](seo/cursor-taking-too-much-disk-space-on-mac.md)
- [Why iCloud Desktop and Documents can be risky for coding projects](seo/icloud-desktop-documents-coding-projects.md)
