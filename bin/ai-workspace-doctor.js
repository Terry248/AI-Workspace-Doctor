#!/usr/bin/env node
import { writeFile } from 'node:fs/promises';
import { scanWorkspace } from '../src/scanner.js';
import { renderMarkdownReport } from '../src/report.js';
import { parseCliArgs, renderHelp } from '../src/cli.js';

async function main() {
  const args = parseCliArgs(process.argv.slice(2));

  if (args.help) {
    console.log(renderHelp());
    return;
  }

  if (args.version) {
    console.log('0.1.0');
    return;
  }

  const report = await scanWorkspace({
    roots: args.paths,
    maxDepth: args.maxDepth,
    includeDefaults: args.includeDefaults,
    followSymlinks: args.followSymlinks
  });

  const output = args.json
    ? JSON.stringify(report, null, 2)
    : renderMarkdownReport(report);

  if (args.output) {
    await writeFile(args.output, `${output}\n`, 'utf8');
    console.error(`Report written to ${args.output}`);
    return;
  }

  console.log(output);
}

main().catch((error) => {
  console.error(`AI Workspace Doctor failed: ${error.message}`);
  process.exitCode = 1;
});
