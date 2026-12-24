import { defineConfig } from 'allure';

export default defineConfig({
  name: 'Automatizacion web - Desafio #1',
  hideLabels: ['language', 'framework', 'package', 'titlePath', 'host', 'thread', 'parentSuite', 'suite', 'subSuite'],
  historyPath: './allure-history/history.jsonl',
  historyBaseUrl: process.env.HISTORY_BASE_URL,
  historyLimit: 20,
  plugins: {
    awesome: {
      options: {
        reportName: 'Automatizacion web - Desafio #1',
        reportLanguage: 'es',
        singleFile: true,
        groupBy: ['feature'],
      },
    },
  },
});
