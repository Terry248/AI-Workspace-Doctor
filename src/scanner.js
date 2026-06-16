import { lstat, opendir } from 'node:fs/promises';
import path from 'node:path';
import { TARGET_DIRECTORIES, PROJECT_MARKERS } from './constants.js';
import { discoverDefaultRoots, getPathContext, normalizeRoots } from './paths.js';

const DEFAULT_SIZE_LIMIT = 1_000_000;

export async function scanWorkspace(options = {}) {
  const explicitRoots = options.roots?.length
    ? await normalizeRoots(options.roots)
    : [];
  const defaultRoots = options.includeDefaults === false || explicitRoots.length
    ? []
    : await discoverDefaultRoots();
  const roots = explicitRoots.length ? explicitRoots : defaultRoots;

  const state = {
    startedAt: new Date().toISOString(),
    options: {
      maxDepth: options.maxDepth ?? 6,
      followSymlinks: Boolean(options.followSymlinks),
      readOnly: true,
      contentInspection: false
    },
    roots,
    findings: [],
    errors: [],
    directoriesScanned: 0,
    filesMeasured: 0
  };

  for (const root of roots) {
    await scanDirectory({
      currentPath: path.resolve(root),
      rootPath: path.resolve(root),
      depth: 0,
      nearestProjectPath: '',
      state
    });
  }

  state.finishedAt = new Date().toISOString();
  state.summary = summarize(state);
  return state;
}

async function scanDirectory(context) {
  const { currentPath, rootPath, depth, nearestProjectPath, state } = context;
  if (depth > state.options.maxDepth) {
    return;
  }

  let entries;
  try {
    entries = await readDirectoryEntries(currentPath);
    state.directoriesScanned += 1;
  } catch (error) {
    state.errors.push({ path: currentPath, message: error.message });
    return;
  }

  const entryNames = new Set(entries.map((entry) => entry.name));
  const currentIsProject = [...PROJECT_MARKERS].some((marker) => entryNames.has(marker));
  const projectPath = currentIsProject ? currentPath : nearestProjectPath;

  for (const entry of entries) {
    if (!entry.isDirectory() && !entry.isSymbolicLink()) {
      continue;
    }

    const childPath = path.join(currentPath, entry.name);

    if (entry.isSymbolicLink() && !state.options.followSymlinks) {
      continue;
    }

    const targetProfile = TARGET_DIRECTORIES.get(entry.name);
    if (targetProfile) {
      const measured = await measureDirectory(childPath, state);
      state.findings.push(createFinding({
        targetPath: childPath,
        name: entry.name,
        profile: targetProfile,
        measured,
        projectPath,
        rootPath
      }));
      continue;
    }

    await scanDirectory({
      currentPath: childPath,
      rootPath,
      depth: depth + 1,
      nearestProjectPath: projectPath,
      state
    });
  }
}

async function readDirectoryEntries(directoryPath) {
  const directory = await opendir(directoryPath);
  const entries = [];
  for await (const entry of directory) {
    entries.push(entry);
  }
  return entries;
}

async function measureDirectory(directoryPath, state) {
  const measured = {
    sizeBytes: 0,
    fileCount: 0,
    directoryCount: 0,
    truncated: false
  };

  async function walk(currentPath) {
    if (measured.fileCount + measured.directoryCount >= DEFAULT_SIZE_LIMIT) {
      measured.truncated = true;
      return;
    }

    let entries;
    try {
      entries = await readDirectoryEntries(currentPath);
    } catch (error) {
      state.errors.push({ path: currentPath, message: error.message });
      return;
    }

    for (const entry of entries) {
      const childPath = path.join(currentPath, entry.name);
      let stats;
      try {
        stats = await lstat(childPath);
      } catch (error) {
        state.errors.push({ path: childPath, message: error.message });
        continue;
      }

      if (stats.isDirectory()) {
        measured.directoryCount += 1;
        await walk(childPath);
      } else {
        measured.fileCount += 1;
        measured.sizeBytes += stats.size;
        state.filesMeasured += 1;
      }

      if (measured.truncated) {
        return;
      }
    }
  }

  await walk(directoryPath);
  return measured;
}

function createFinding({ targetPath, name, profile, measured, projectPath, rootPath }) {
  const pathContext = getPathContext(targetPath);
  const score = riskScore({ profile, measured, pathContext });

  const issues = [];
  if (pathContext.isPotentialICloudDesktopDocuments && profile.iCloudRisk) {
    issues.push('Likely to create iCloud sync churn or conflicts.');
  }
  if (profile.reclaimable && measured.sizeBytes > 0) {
    issues.push('Generated data that may be recoverable from package managers or build tools.');
  }
  if (name === '.git' && pathContext.isPotentialICloudDesktopDocuments) {
    issues.push('Git object databases are noisy under Desktop/Documents sync.');
  }
  if (!issues.length) {
    issues.push('Detected as a workspace hygiene signal.');
  }

  return {
    path: targetPath,
    name,
    category: profile.category,
    severity: severityFromScore(score),
    riskScore: score,
    sizeBytes: measured.sizeBytes,
    fileCount: measured.fileCount,
    directoryCount: measured.directoryCount,
    sizeMeasurementTruncated: measured.truncated,
    reclaimable: profile.reclaimable,
    projectPath: projectPath || '',
    rootPath,
    location: pathContext.label,
    iCloudRisk: pathContext.isPotentialICloudDesktopDocuments && profile.iCloudRisk,
    issues,
    recommendation: profile.recommendation
  };
}

function riskScore({ profile, measured, pathContext }) {
  let score = 10;

  if (pathContext.isPotentialICloudDesktopDocuments && profile.iCloudRisk) {
    score += 45;
  }

  if (profile.reclaimable) {
    score += 15;
  }

  if (measured.sizeBytes >= 10 * 1024 ** 3) {
    score += 30;
  } else if (measured.sizeBytes >= 2 * 1024 ** 3) {
    score += 22;
  } else if (measured.sizeBytes >= 500 * 1024 ** 2) {
    score += 14;
  } else if (measured.sizeBytes >= 100 * 1024 ** 2) {
    score += 8;
  }

  if (measured.fileCount >= 100_000) {
    score += 15;
  } else if (measured.fileCount >= 20_000) {
    score += 8;
  }

  return Math.min(score, 100);
}

function severityFromScore(score) {
  if (score >= 70) {
    return 'high';
  }
  if (score >= 40) {
    return 'medium';
  }
  return 'low';
}

function summarize(state) {
  const findings = [...state.findings].sort((left, right) => right.riskScore - left.riskScore);
  const bySeverity = { high: 0, medium: 0, low: 0 };
  let targetSizeBytes = 0;
  let reclaimableSizeBytes = 0;
  let iCloudRiskCount = 0;

  for (const finding of findings) {
    bySeverity[finding.severity] += 1;
    targetSizeBytes += finding.sizeBytes;
    if (finding.reclaimable) {
      reclaimableSizeBytes += finding.sizeBytes;
    }
    if (finding.iCloudRisk) {
      iCloudRiskCount += 1;
    }
  }

  state.findings = findings;

  return {
    rootsScanned: state.roots.length,
    directoriesScanned: state.directoriesScanned,
    filesMeasured: state.filesMeasured,
    findings: findings.length,
    bySeverity,
    iCloudRiskCount,
    targetSizeBytes,
    reclaimableSizeBytes,
    errorCount: state.errors.length
  };
}
