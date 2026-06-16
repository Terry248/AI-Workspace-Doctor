import { access, realpath } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { toPosixPath } from './format.js';

export function expandHome(input) {
  if (input === '~') {
    return os.homedir();
  }

  if (input.startsWith('~/')) {
    return path.join(os.homedir(), input.slice(2));
  }

  return input;
}

export async function discoverDefaultRoots() {
  const home = os.homedir();
  const candidates = [
    path.join(home, 'Desktop'),
    path.join(home, 'Documents'),
    path.join(home, 'Downloads'),
    path.join(home, 'Developer'),
    path.join(home, 'Code'),
    path.join(home, 'Projects'),
    path.join(home, 'workspace'),
    path.join(home, 'Documents', 'workspace'),
    path.join(home, 'Library', 'Mobile Documents', 'com~apple~CloudDocs')
  ];

  return uniqueExistingPaths(candidates);
}

export async function normalizeRoots(paths) {
  const resolved = paths.map((candidate) => path.resolve(expandHome(candidate)));
  return uniqueExistingPaths(resolved);
}

async function uniqueExistingPaths(candidates) {
  const output = [];
  const seen = new Set();

  for (const candidate of candidates) {
    try {
      await access(candidate);
      const physicalPath = await realpath(candidate);
      if (!seen.has(physicalPath)) {
        seen.add(physicalPath);
        output.push(candidate);
      }
    } catch {
      // Missing default folders are normal on many Macs.
    }
  }

  return output;
}

export function getPathContext(targetPath) {
  const home = os.homedir();
  const normalized = toPosixPath(targetPath);
  const homeRelative = toPosixPath(path.relative(home, targetPath));
  const isInICloudDrive = normalized.includes('/Library/Mobile Documents/com~apple~CloudDocs/');
  const isDesktop = homeRelative === 'Desktop' || homeRelative.startsWith('Desktop/');
  const isDocuments = homeRelative === 'Documents' || homeRelative.startsWith('Documents/');
  const isDownloads = homeRelative === 'Downloads' || homeRelative.startsWith('Downloads/');

  return {
    isInICloudDrive,
    isDesktop,
    isDocuments,
    isDownloads,
    isPotentialICloudDesktopDocuments: isInICloudDrive || isDesktop || isDocuments,
    label: isInICloudDrive
      ? 'iCloud Drive'
      : isDesktop
        ? 'Desktop'
        : isDocuments
          ? 'Documents'
          : isDownloads
            ? 'Downloads'
            : 'local'
  };
}
