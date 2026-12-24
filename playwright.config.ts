import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { environment } from './config/environment';

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['src/steps/**/*.ts', 'src/fixtures/test.ts'],
  language: 'es',
});

// en process.env para que los workers usen la misma carpeta
process.env.RUN_ID ??= new Date().toISOString().replace(/\.\d+Z$/, 'Z').replace(/:/g, '-');

export default defineConfig({
  testDir,
  outputDir: 'test-results',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    [
      'allure-playwright',
      {
        resultsDir: `allure-results/${process.env.RUN_ID}`,
        detail: false,
        environmentInfo: {
          Ambiente: environment.name,
          URL: environment.baseURL,
          Navegador: 'Chromium',
          Node: process.version,
        },
      },
    ],
  ],
  use: {
    baseURL: environment.baseURL,
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
