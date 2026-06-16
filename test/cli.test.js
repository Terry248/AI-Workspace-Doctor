import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCliArgs } from '../src/cli.js';
import { formatBytes } from '../src/format.js';

test('parses repeated paths and JSON output', () => {
  const args = parseCliArgs(['--path', '~/Desktop', '-p', './demo', '--json', '--max-depth', '4']);
  assert.deepEqual(args.paths, ['~/Desktop', './demo']);
  assert.equal(args.json, true);
  assert.equal(args.maxDepth, 4);
});

test('formats byte values for reports', () => {
  assert.equal(formatBytes(0), '0 B');
  assert.equal(formatBytes(1024), '1.0 KB');
  assert.equal(formatBytes(10 * 1024 * 1024), '10 MB');
});
