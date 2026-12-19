import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const workspaceRoot = process.cwd();
const [exampleName, ...exampleArgs] = process.argv.slice(2);

if (!exampleName) {
  fail('Usage: pnpm run example <example-name> [args...]');
}

const examplePath = resolveExamplePath(exampleName);

run('pnpm', ['run', 'build']);
run('node', ['--import', 'tsx', examplePath, ...exampleArgs]);

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: workspaceRoot,
    stdio: 'inherit',
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function resolveExamplePath(name) {
  const normalizedName = name.endsWith('.ts') ? name : `${name}.ts`;
  const candidates = normalizedName.includes('/')
    ? [resolve(workspaceRoot, 'examples', normalizedName)]
    : [
        resolve(workspaceRoot, 'examples', normalizedName),
        resolve(workspaceRoot, 'examples', 'base', normalizedName),
        resolve(workspaceRoot, 'examples', 'advanced', normalizedName),
      ];

  const match = candidates.find((candidate) => existsSync(candidate));
  if (match === undefined) {
    fail(`Unknown example: ${name}`);
  }
  return match;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
