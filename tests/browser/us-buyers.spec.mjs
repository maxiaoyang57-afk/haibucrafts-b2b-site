import {test, expect} from '@playwright/test';

test('shortlist by pack, calculate batches and carry an editable estimate to the quote', async ({page}, info) => {
  if (info.project.name === 'phone-414') await page.setViewportSize({width:1440,height:900});
  await page.route('**/api/inquiry', route => route.abort());
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const [slug, sku] of [['polymer-clay-slices-wholesale','YX053'],['sequins-glitter-confetti','MA274']]) {
    await page.goto('/products/' + slug + '/');
    const strip = page.locator('.sourcing');
    await expect(strip.locator('[data-compare-sku]')).toHaveCount(3);
    await expect.poll(() => strip.locator('img').evaluateAll(imgs => imgs.every(img => img.naturalWidth > 0))).toBe(true);
    const add = strip.locator('[data-compare-sku="' + sku + '"] button');
    await add.click();
    await expect(add).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('[data-buyer-comparison="' + sku + '"] [data-add-to-quote]')).toHaveAttribute('aria-pressed','true');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.getByText('Estimate quantities by batch').click();
  const calc = page.locator('#batch-form');
  await calc.locator('[name=batches]').fill('2');
  await calc.locator('[name=jars]').fill('500');
  await calc.locator('[name=dose]').fill('0.125');
  await expect(calc.locator('output')).toContainText('125 g');
  await calc.locator('select[name=unit]').selectOption('pcs');
  await expect(calc.locator('output')).toContainText('whole pieces');
  await calc.locator('[name=dose]').fill('5');
  await expect(calc.locator('output')).toContainText('5,000 pcs');
  await calc.locator('select[name=unit]').selectOption('g');
  await expect(calc.locator('output')).toContainText('5 kg');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await calc.locator('button').click();
  await expect(page.locator('input[name=quantity]')).toHaveValue('5 kg');
  await expect(page.locator('input[name=sku]')).toHaveValue('YX053, MA274');
  await expect(page.locator('[name=message]')).toHaveValue(/2 batch.*500 jars/);
  await expect(page.locator('[name=packaging]')).toHaveValue('Compare bulk and portion packs');
  await page.locator('[name=message]').fill('My own notes');
  await page.getByRole('button',{name:'Remove MA274 from quote list'}).click();
  await expect(page.locator('[name=message]')).toHaveValue('My own notes');
  await page.goto('/request-quote/');
  await expect(page.locator('[name=quantity]')).toHaveValue('');
  expect(errors).toEqual([]);
});
