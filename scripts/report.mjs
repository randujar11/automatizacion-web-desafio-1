import { execSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';

const run = existsSync('allure-results') ? readdirSync('allure-results').sort().at(-1) : undefined;
if (!run) {
  console.error('No hay resultados. Ejecuta primero: npm test');
  process.exit(1);
}

const open = process.argv.includes('--open');
const output = process.argv.slice(2).find((arg) => arg !== '--open') ?? `allure-report/${run}`;
if (!existsSync(`${output}/index.html`)) {
  execSync(`npx allure generate "allure-results/${run}" --output "${output}"`, { stdio: 'inherit' });
}
console.log(`Reporte: ${output}/index.html`);
if (open) execSync(`npx allure open "${output}"`, { stdio: 'inherit' });
