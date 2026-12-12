import { test, expect } from '@playwright/test';

async function openPicker(page, desktop) {
  await page.locator('#season').click();
  if (desktop) {
    await page.locator('#allSeason').click();
    await expect(page.locator('[data-holiday]')).toHaveCount(9);
    await expect.poll(() => page.evaluate(() =>
      document.querySelector('.hero-product-grid').getBoundingClientRect().top >=
      document.querySelector('#island').getBoundingClientRect().bottom)).toBe(true);
    await page.locator('[data-holiday=v]').click();
  }
  await page.locator('#more').selectOption('v');
}

test('seasonal quote survives reload with quantities and separate delivery dates', async ({ page }, info) => {
  const desktop = ['phone-375', 'phone-414'].includes(info.project.name);
  if (desktop) await page.setViewportSize({width: info.project.name === 'phone-375' ? 768 : 1440, height:900});
  await page.route('**/api/inquiry', route => route.abort());
  await page.goto('/');
  await page.locator('[data-analytics-decline]').click();
  await openPicker(page, desktop);
  await page.locator('#cards [data-sku=YX625]').click();
  await page.locator('#more').selectOption('e');
  await page.locator('#cards [data-sku=YX154]').click();
  await page.locator('#next').click();
  await page.getByLabel('Quantity for YX625').fill('2 kg');
  await page.getByLabel('Quantity for YX154').fill('10 bags');
  await page.locator('#country').fill('US 10001');
  await page.locator('#arrival').fill('2030-02-01');
  await page.locator('#override-e').fill('2030-03-01');
  await page.locator('#notes').fill('Quote samples first.');
  await page.reload();
  await expect(page.locator('.quote-list-count').first()).toHaveText('2');
  await openPicker(page, desktop);
  await page.locator('#next').click();
  await expect(page.locator('#override-e')).toHaveValue('2030-03-01');
  await page.locator('#next').click();
  await expect(page).toHaveURL(/\/request-quote\/\?quote_list=1&source=seasonal$/);
  await expect(page.locator('[data-quote-quantity=YX625]')).toHaveValue('2 kg');
  await expect(page.locator('[data-quote-quantity=YX154]')).toHaveValue('10 bags');
  await expect(page.locator('[name=country]')).toHaveValue('US 10001');
  await expect(page.locator('[name=target_delivery_date]')).toHaveValue('2030-02-01');
  const message = page.locator('[name=message]');
  await expect(message).toHaveValue(/YX154.*2030-03-01\nQuote samples first\./);
  await page.getByRole('button', {name:'Remove YX154 from quote list'}).click();
  await expect(message).not.toHaveValue(/YX154/);
  await expect(message).toHaveValue(/Quote samples first/);
});

test('seasonal selection respects the shared 20 product limit', async ({page}) => {
  await page.goto('/');
  await page.locator('[data-analytics-decline]').click();
  const initial = await page.evaluate(async () => {
    const catalog = await (await fetch('/assets/v2/product-catalog.json')).json();
    const list = await window.HAIBU_QUOTE_LIST_READY;
    await list.ready;
    const codes = catalog.products.map(p => p.sku).filter(sku => !['YX625','MA602'].includes(sku)).slice(0,19);
    for (const code of codes) list.setItem(code, '1 bag');
    return codes;
  });
  await page.reload();
  await openPicker(page, false);
  await page.locator('#cards [data-sku=YX625]').click();
  await page.locator('#cards [data-sku=MA602]').click();
  await expect(page.locator('#notice')).toContainText('20 products');
  expect(await page.evaluate(() => window.HAIBU_QUOTE_LIST.getItems().map(item => item.sku))).toEqual([...initial, 'YX625']);
});
