export const TARGET_DIRECTORIES = new Map([
  ['.git', {
    category: 'project-history',
    reclaimable: false,
    iCloudRisk: true,
    recommendation: 'Keep it with the project, but avoid syncing it through iCloud Desktop/Documents.'
  }],
  ['node_modules', {
    category: 'dependency-cache',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Usually safe to regenerate with npm, pnpm, or yarn after checking lockfiles.'
  }],
  ['.next', {
    category: 'build-output',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Next.js build cache; usually safe to regenerate.'
  }],
  ['.nuxt', {
    category: 'build-output',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Nuxt build cache; usually safe to regenerate.'
  }],
  ['.svelte-kit', {
    category: 'build-output',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'SvelteKit build cache; usually safe to regenerate.'
  }],
  ['.turbo', {
    category: 'build-cache',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Turborepo cache; usually safe to regenerate.'
  }],
  ['.cache', {
    category: 'tool-cache',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Tool cache; inspect the parent project before cleanup.'
  }],
  ['.venv', {
    category: 'virtual-env',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Python virtual environment; usually safe to recreate from dependency files.'
  }],
  ['venv', {
    category: 'virtual-env',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Python virtual environment; usually safe to recreate from dependency files.'
  }],
  ['dist', {
    category: 'build-output',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Build output; usually safe to regenerate from source.'
  }],
  ['build', {
    category: 'build-output',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Build output; usually safe to regenerate from source.'
  }],
  ['coverage', {
    category: 'test-output',
    reclaimable: true,
    iCloudRisk: false,
    recommendation: 'Test coverage output; usually safe to regenerate.'
  }],
  ['__pycache__', {
    category: 'python-cache',
    reclaimable: true,
    iCloudRisk: true,
    recommendation: 'Python bytecode cache; safe to regenerate.'
  }],
  ['.pytest_cache', {
    category: 'test-cache',
    reclaimable: true,
    iCloudRisk: false,
    recommendation: 'Pytest cache; safe to regenerate.'
  }]
]);

export const PROJECT_MARKERS = new Set([
  '.git',
  'package.json',
  'pnpm-lock.yaml',
  'yarn.lock',
  'package-lock.json',
  'pyproject.toml',
  'requirements.txt',
  'go.mod',
  'Cargo.toml',
  'composer.json',
  'Gemfile',
  'deno.json',
  'bun.lockb'
]);
