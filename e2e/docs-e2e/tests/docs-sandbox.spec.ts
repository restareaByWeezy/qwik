import { test, expect } from '@playwright/test';

test.describe('Sandbox smoke tests', () => {
  test('counter example page loads', async ({ page }) => {
    await page.goto('/examples/reactivity/counter/');
    await expect(page).toHaveTitle(/Counter/);

    // Verify the code editor area is present
    await expect(page.getByRole('button', { name: 'app.tsx' })).toBeVisible();
  });

  test('counter click works in REPL', async ({ page }) => {
    await page.goto('/examples/reactivity/counter/');

    // Wait for REPL to finish loading
    const spinner = page.locator('.repl-spinner');
    await expect(spinner).toBeVisible({ timeout: 30_000 });
    await expect(spinner).not.toBeVisible({ timeout: 60_000 });

    // Find the counter in the nested iframes
    const counterFrame = page.locator('iframe').contentFrame().locator('iframe').contentFrame();

    const countValue = counterFrame.locator('main>p').first();
    const clickButton = counterFrame.getByRole('button', { name: 'Click' });

    await expect(countValue).toHaveText('Count: 0');
    await clickButton.click();
    await expect(countValue).toHaveText('Count: 1');
  });
});
