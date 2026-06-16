export function parseCliArgs(argv) {
  const args = {
    paths: [],
    maxDepth: 6,
    includeDefaults: true,
    followSymlinks: false,
    json: false,
    output: '',
    help: false,
    version: false
  };

  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];

    if (value === '--help' || value === '-h') {
      args.help = true;
      continue;
    }

    if (value === '--version' || value === '-v') {
      args.version = true;
      continue;
    }

    if (value === '--json') {
      args.json = true;
      continue;
    }

    if (value === '--no-defaults') {
      args.includeDefaults = false;
      continue;
    }

    if (value === '--follow-symlinks') {
      args.followSymlinks = true;
      continue;
    }

    if (value === '--path' || value === '-p') {
      const next = argv[index + 1];
      if (!next) {
        throw new Error(`${value} requires a directory path`);
      }
      args.paths.push(next);
      index += 1;
      continue;
    }

    if (value === '--max-depth') {
      const next = argv[index + 1];
      if (!next || Number.isNaN(Number(next))) {
        throw new Error('--max-depth requires a number');
      }
      args.maxDepth = Math.max(1, Number.parseInt(next, 10));
      index += 1;
      continue;
    }

    if (value === '--output' || value === '-o') {
      const next = argv[index + 1];
      if (!next) {
        throw new Error(`${value} requires a file path`);
      }
      args.output = next;
      index += 1;
      continue;
    }

    if (value.startsWith('-')) {
      throw new Error(`Unknown option: ${value}`);
    }

    args.paths.push(value);
  }

  return args;
}

export function renderHelp() {
  return `AI Workspace Doctor

Read-only scanner for Mac AI coding workspaces.

Usage:
  ai-workspace-doctor [options] [paths...]

Options:
  -p, --path <dir>       Scan a directory. Can be repeated.
      --max-depth <n>    Limit recursive discovery depth. Default: 6.
      --no-defaults      Only scan explicit paths.
      --json             Print JSON instead of Markdown.
  -o, --output <file>    Write the report to a file.
      --follow-symlinks  Follow symlinked directories. Default: false.
  -h, --help             Show this help.
  -v, --version          Show version.

Safety:
  This MVP never deletes, moves, rewrites, uploads, or reads source file content.
  It only inspects directory names, file sizes, and basic filesystem metadata.`;
}
