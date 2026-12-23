import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*-test.ts',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.bspb.ru',
    browserName: 'chromium',
    headless: false,
    ignoreHTTPSErrors: true,
    trace: 'retain-on-failure',
  },
});
