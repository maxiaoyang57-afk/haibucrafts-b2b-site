import { test, expect } from '@playwright/test';

const category = '/products/resin-charms-for-slime/';
test('resin themes support overlapping motifs, exact search and category return', async ({ page }) => {
  await page.route('**/*', route => {
    const req = route.request();
    if (!req.url().startsWith('http://127.0.0.1:4173/') || !['GET','HEAD'].includes(req.method())) return route.abort();
    return route.continue();
  });
  await page.goto(category);
  const ocean = page.locator('[data-product-filter="ocean"]');
  const search = page.locator('[data-product-search]');
  const count = page.locator('[data-product-count]');
  const initial = await count.innerText();
  const detail = sku => page.locator('[data-product-card]').filter({
    has: page.getByText(sku, { exact: true })
  }).locator('a.product-detail-link');
  await ocean.click();
  const filtered = await count.innerText();
  expect(filtered).not.toBe(initial);
  for (const sku of ['RW003177', 'RW25864', 'RW25840', 'RW25888']) await expect(detail(sku)).toBeVisible();
  await expect(detail('RW25921')).toBeHidden();
  await detail('RW25840').click();
  await page.getByRole('link', { name: 'Back to Category', exact: true }).click();
  await expect(ocean).toHaveAttribute('aria-pressed', 'true');
  await expect(count).toHaveText(filtered);
  await expect(detail('RW25840')).toBeInViewport();
  await search.fill('RW003177');
  await detail('RW003177').click();
  await page.getByRole('link', { name: 'Back to Category', exact: true }).click();
  await expect(search).toHaveValue('RW003177');
  await expect(count).toHaveText('1 product');
  await expect(detail('RW003177')).toBeInViewport();
  await page.goto('/products/');
  await page.goto(category);
  await expect(count).toHaveText(initial);
  await expect(search).toHaveValue('');
});
