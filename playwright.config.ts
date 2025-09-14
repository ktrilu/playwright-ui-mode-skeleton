import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  // You can tweak fullyParallel and retries if you want
  fullyParallel: false,
  retries: 0,
  reporter: [['list']],
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://example.com',
    headless: true,                 // UI Mode still works; set to false to see headed via Xvfb
    trace: 'on-first-retry',        // capture rich traces on retry
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
});
