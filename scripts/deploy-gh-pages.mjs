import { execFileSync, execSync } from 'node:child_process';
import { existsSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const rootDir = resolve(process.cwd());
const distDir = join(rootDir, 'dist');
const distGitDir = join(distDir, '.git');
const repoUrl = 'https://github.com/Hancl777/blog.git';

function run(cmd, args, cwd) {
  execFileSync(cmd, args, { cwd, stdio: 'inherit' });
}

for (const cacheDir of [join(rootDir, 'node_modules', '.astro'), join(rootDir, '.astro')]) {
  if (existsSync(cacheDir)) {
    rmSync(cacheDir, { recursive: true, force: true });
  }
}

execSync('pnpm run build', { cwd: rootDir, stdio: 'inherit' });

const nojekyllPath = join(distDir, '.nojekyll');
if (!existsSync(nojekyllPath)) {
  writeFileSync(nojekyllPath, '');
}

const objFormat = execFileSync('git', ['rev-parse', '--show-object-format'], {
  cwd: rootDir,
  encoding: 'utf8',
}).trim() || 'sha256';

try {
  if (existsSync(distGitDir)) {
    rmSync(distGitDir, { recursive: true, force: true });
  }
  run('git', ['init', `--object-format=${objFormat}`, '-b', 'gh-pages'], distDir);
  run('git', ['config', 'core.autocrlf', 'false'], distDir);
  run('git', ['add', '-A'], distDir);
  run('git', ['commit', '-q', '-m', 'Deploy static build to gh-pages'], distDir);
  run('git', ['push', '-f', repoUrl, 'gh-pages'], distDir);
  console.log('\nDeployed dist/ to gh-pages successfully.');
} finally {
  if (existsSync(distGitDir)) {
    rmSync(distGitDir, { recursive: true, force: true });
  }
}
