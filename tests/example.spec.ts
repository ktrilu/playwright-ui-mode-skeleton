import { test, expect } from '@playwright/test';

test('@smoke math works', async () => {
  expect(2 + 2).toBe(4);
});

test('optional: visit example.com title contains Example', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/i);
});
