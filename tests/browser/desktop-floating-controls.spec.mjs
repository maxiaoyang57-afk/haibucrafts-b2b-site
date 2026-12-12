import { expect, test } from '@playwright/test';

test('desktop contact and return controls stay reachable through reviews and the quote form', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone-390', 'One responsive run');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/api/inquiry', route => route.abort());
  const chat = page.locator('.whatsapp-float');
  const back = page.locator('.back-top');
  const usable = async () => {
    await expect(chat).toHaveCSS('opacity', '1');
    await expect(chat).not.toHaveAttribute('aria-hidden', 'true');
    await chat.click({ trial: true });
    await back.click({ trial: true });
  };
  for (const [path, selector] of [['/', '#buyer-feedback > .container'], ['/request-quote/', '[data-quote-form]']]) {
    await page.setViewportSize({width: 1440, height: 800});
    await page.goto(path);
    const section = page.locator(selector);
    await expect(chat).toHaveAttribute('href', /^https:\/\/wa\.me\/8618632026595/);
    await expect(back).toBeHidden();
    await page.evaluate(() => window.scrollTo(0, 100));
    await usable();
    for (const width of [1440, 1181, 1024, 681, 1920]) {
      await page.setViewportSize({width, height: 800});
      await section.evaluate(el => el.scrollIntoView({block: 'center'}));
      if (path === '/') await expect(page.locator('body')).toHaveClass(/is-reading-feedback/);
      await usable();
      const rect = await section.boundingBox();
      for (const button of [chat, back]) {
        expect(rect.x + rect.width).toBeLessThanOrEqual((await button.boundingBox()).x);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    }
    await page.setViewportSize({width:390, height:800});
    await section.evaluate(el => el.scrollIntoView({block:'center'}));
    if (path === '/') await expect(chat).toBeHidden();
    else await expect(chat).toHaveCSS('opacity','0');
    await page.setViewportSize({width:1366, height:800});
    await section.evaluate(el => el.scrollIntoView({block:'center'}));
    await usable();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await usable();
    await back.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(back).toBeHidden();
    await expect(chat).toHaveCSS('opacity', '1');
  }
});
