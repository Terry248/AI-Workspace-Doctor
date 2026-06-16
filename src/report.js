import { formatBytes } from './format.js';

export function renderMarkdownReport(report) {
  const lines = [];
  lines.push('# AI Workspace Doctor Report');
  lines.push('');
  lines.push(`Generated: ${report.finishedAt}`);
  lines.push('');
  lines.push('Safety: read-only scan. No files were deleted, moved, rewritten, uploaded, or opened for source-content inspection.');
  lines.push('');
  lines.push('## Summary');
  lines.push('');
  lines.push(`- Roots scanned: ${report.summary.rootsScanned}`);
  lines.push(`- Directories scanned: ${report.summary.directoriesScanned}`);
  lines.push(`- Findings: ${report.summary.findings}`);
  lines.push(`- iCloud/Desktop/Documents risk findings: ${report.summary.iCloudRiskCount}`);
  lines.push(`- Total detected target size: ${formatBytes(report.summary.targetSizeBytes)}`);
  lines.push(`- Potentially reclaimable generated data: ${formatBytes(report.summary.reclaimableSizeBytes)}`);
  lines.push(`- Severity: ${report.summary.bySeverity.high} high, ${report.summary.bySeverity.medium} medium, ${report.summary.bySeverity.low} low`);

  if (report.roots.length) {
    lines.push('');
    lines.push('## Scan Roots');
    lines.push('');
    for (const root of report.roots) {
      lines.push(`- \`${root}\``);
    }
  }

  lines.push('');
  lines.push('## Findings');
  lines.push('');

  if (!report.findings.length) {
    lines.push('No target directories were found within the selected depth.');
  } else {
    const topFindings = report.findings.slice(0, 50);
    for (const finding of topFindings) {
      lines.push(`### ${severityIcon(finding.severity)} ${finding.name} - ${formatBytes(finding.sizeBytes)}`);
      lines.push('');
      lines.push(`- Path: \`${finding.path}\``);
      if (finding.projectPath) {
        lines.push(`- Nearest project: \`${finding.projectPath}\``);
      }
      lines.push(`- Category: ${finding.category}`);
      lines.push(`- Severity: ${finding.severity} (${finding.riskScore}/100)`);
      lines.push(`- Files measured: ${finding.fileCount}`);
      lines.push(`- Reclaimable candidate: ${finding.reclaimable ? 'yes' : 'no'}`);
      lines.push(`- iCloud/Desktop/Documents risk: ${finding.iCloudRisk ? 'yes' : 'no'}`);
      lines.push(`- Why it matters: ${finding.issues.join(' ')}`);
      lines.push(`- Suggested next step: ${finding.recommendation}`);
      if (finding.sizeMeasurementTruncated) {
        lines.push('- Note: size measurement was truncated for safety; actual size may be larger.');
      }
      lines.push('');
    }

    if (report.findings.length > topFindings.length) {
      lines.push(`_Showing top ${topFindings.length} findings out of ${report.findings.length}._`);
      lines.push('');
    }
  }

  if (report.errors.length) {
    lines.push('## Scan Notes');
    lines.push('');
    lines.push(`Some paths could not be read because of permissions or filesystem changes during the scan (${report.errors.length} notes).`);
  }

  lines.push('## What This MVP Does Not Do');
  lines.push('');
  lines.push('- It does not delete generated folders.');
  lines.push('- It does not move projects out of iCloud.');
  lines.push('- It does not create symlinks or rewrite old paths.');
  lines.push('- It does not upload file names, paths, or contents.');
  lines.push('');
  lines.push('Future paid workflows should generate an auditable migration plan first, then require explicit confirmation before any reversible change.');

  return lines.join('\n');
}

function severityIcon(severity) {
  if (severity === 'high') {
    return '[HIGH]';
  }
  if (severity === 'medium') {
    return '[MEDIUM]';
  }
  return '[LOW]';
}
