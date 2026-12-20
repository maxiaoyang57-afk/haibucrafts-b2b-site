import { test, expect } from '@playwright/test';
import fs from 'node:fs';
const catalog = JSON.parse(fs.readFileSync('assets/v2/product-catalog.json','utf8')).products;
const selectUrl = sku => catalog.find(p => p.sku === sku).productionPath;
for(const w of [375,1440]) {
  test('cross-category quote stays editable while browsing at '+w, async ({page,context}) => {
    await page.setViewportSize({width:w,height:900});
    const posted = [];
    await context.route('**/*', route => {
      const r = route.request();
      if (r.url().includes('/api/inquiry')) posted.push(r.url());
      return r.method()==='GET' && r.url().startsWith('http://127.0.0.1:4173/') && !r.url().includes('/api/') ? route.continue() : route.abort();
    });
    const original = {YX4138:'1 kg',SLM26529:'200 packs',RW979:'300 pcs',MA084:'500 g'};
    for (const sku of Object.keys(original)) {
      await page.goto(selectUrl(sku));
      await page.locator('[data-add-to-quote="'+sku+'"]').first().click();
    }
    await page.locator('[data-quote-list-count]').first().click();
    for (const [sku,value] of Object.entries(original)) await page.getByLabel('Target quantity for '+sku,{exact:true}).fill(value);
    const fields={country:'United States',target_delivery_date:'2027-03-01',message:'Compare loose bags and portions for 200 kits'};
    for (const [name,value] of Object.entries(fields)) {
      await expect(page.locator('[name="'+name+'"]')).toBeVisible();
      await page.locator('[name="'+name+'"]').fill(value);
    }
    await page.getByRole('button',{name:'Remove MA084 from quote list'}).click();
    const next = context.waitForEvent('page',{timeout:8000});
    await page.getByRole('link',{name:/Continue browsing products/}).click();
    const other=await next;
    await other.waitForURL('**/products/');
    await other.goto(selectUrl('MA084'));
    await other.locator('[data-add-to-quote="MA084"]').first().click();
    await expect(page.getByLabel('Target quantity for MA084',{exact:true})).toBeVisible();
    await other.close();
    await page.bringToFront();
    for (const [name,value] of Object.entries(fields)) await expect(page.locator('[name="'+name+'"]')).toHaveValue(value);
    for (const [sku,value] of Object.entries(original)) await expect(page.getByLabel('Target quantity for '+sku,{exact:true})).toHaveValue(sku==='MA084'?'':value);
    await expect(page.locator('[name="sku"]')).toHaveValue(Object.keys(original).join(', '));
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    const exposed=await page.evaluate(()=>JSON.stringify([location.href,localStorage,sessionStorage]));
    for (const value of Object.values(fields)) expect(exposed).not.toContain(value);
    expect(posted).toHaveLength(0);
  });
}
