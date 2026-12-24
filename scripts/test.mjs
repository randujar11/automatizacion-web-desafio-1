import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const args = process.argv.slice(2);
const open = args.includes('--open');
const tagsAt = args.indexOf('--tags');
const tags = tagsAt >= 0 ? args.splice(tagsAt, 2) : [];
const playwrightArgs = args.filter((arg) => arg !== '--open');

process.env.RUN_ID = new Date().toISOString().replace(/\.\d+Z$/, 'Z').replace(/:/g, '-');

const run = (command, params = []) => {
  const line = [command, ...params.map((param) => `"${param}"`)].join(' ');
  return spawnSync(line, { stdio: 'inherit', shell: true }).status ?? 1;
};

const generated = run('npx bddgen', tags);
if (generated !== 0) process.exit(generated);

const result = run('npx playwright test', playwrightArgs);

let report = 0;
if (existsSync(`allure-results/${process.env.RUN_ID}`)) {
  report = run('node scripts/report.mjs', open ? ['--open'] : []);
}

// si fallaron las pruebas, el comando también falla aunque el reporte se haya creado
process.exit(result || report);
