import { test, expect } from '@playwright/test';

const markets = [
  ['resin-charms-for-slime', 'RW1917', 'United States'],
  ['polymer-clay-slices-wholesale', 'YX3194', 'Australia'],
  ['slime-charms-wholesale', 'SLM10008', 'Canada'],
  ['sequins-glitter-confetti', 'MA084', 'United Kingdom']
];

for (const [category, sku, country] of markets) {
  test(`delivery inquiry keeps ${sku} and its editable destination`, async ({ page }) => {
    await page.goto(`/products/${category}/`);
    await page.getByRole('link', { name: new RegExp('delivery quote details for ' + sku) }).click();
    await expect(page.locator('#delivery-quote')).toBeVisible();
    await page.getByRole('link', { name: 'Request a delivery quote for ' + sku + ' to ' + country }).click();
    await expect(page.locator('[name="sku"]')).toHaveValue(sku);
    const destination = page.locator('[name="country"]');
    await expect(destination).toHaveValue(country);
    await destination.fill('New Zealand');
    await expect(destination).toHaveValue('New Zealand');
  });
}
