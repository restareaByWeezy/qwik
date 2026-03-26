import { test, expect } from '@playwright/test';

test.describe('Docs site smoke tests', () => {
  test('home page loads', async ({ page }) => {
    await page.goto('/');
    // Check the page has loaded with meaningful content
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page).toHaveTitle(/Qwik/);
  });

  test('docs overview page loads with sidebar', async ({ page }) => {
    await page.goto('/docs/');
    await expect(page).toHaveTitle(/Qwik/);

    const sidebar = page.locator('#qwik-sidebar');
    await expect(sidebar).toBeVisible();

    // Verify sidebar has multiple sections (don't check exact content)
    const sections = sidebar.locator('summary h5');
    await expect(sections).not.toHaveCount(0);
    expect(await sections.count()).toBeGreaterThanOrEqual(5);
  });

  test('getting started page loads', async ({ page }) => {
    await page.goto('/docs/getting-started/');
    await expect(page).toHaveTitle(/Getting Started/);
    await expect(page.locator('article').first()).toBeVisible();
  });

  test('routing docs page loads', async ({ page }) => {
    await page.goto('/docs/(qwikrouter)/routing/');
    await expect(page).toHaveTitle(/Routing/);
    await expect(page.locator('article').first()).toBeVisible();
  });

  test('client-side navigation works', async ({ page }) => {
    await page.goto('/docs/');
    const firstUrl = page.url();

    // Click the first link in the sidebar
    const sidebarLink = page.locator('#qwik-sidebar a[href]').first();
    await expect(sidebarLink).toBeVisible();
    await sidebarLink.click();

    // Wait for navigation - URL should change or content should update
    await page.waitForURL((url) => url.toString() !== firstUrl);
    await expect(page.locator('article').first()).toBeVisible();
  });

  test('ecosystem page loads', async ({ page }) => {
    await page.goto('/ecosystem/');
    await expect(page).toHaveTitle(/Qwik/);
    await expect(page.locator('main').first()).toBeVisible();
  });

  test('404 page works', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist-12345/');
    // Should get a 404 status or show error content
    expect(response?.status()).toBe(404);
  });
});
