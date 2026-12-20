import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const root = process.cwd();
const previewRoot = path.join(root, 'v2-preview');

const readPreview = (...parts) => readFile(path.join(previewRoot, ...parts), 'utf8');

test('Issue #27 preserves keyboard dismissal and restores focus to the correct trigger', async () => {
  const runtime = await readPreview('assets', 'site-v2.js');
  const brand = await readPreview('assets', 'brand-v2.css');

  assert.match(runtime, /navGroup\?\.classList\.contains\('dropdown-open'\)/);
  assert.match(runtime, /closeProducts\(\{ restoreFocus: true \}\)/);
  assert.match(runtime, /else closeMenu\(\{ restoreFocus: true \}\)/);
  assert.match(runtime, /Close product categories/);
  assert.match(brand, /focus-within:not\(\.dropdown-open\):not\(:hover\)/);
});

test('Issue #27 provides touch targets, sticky offsets and mobile safe-area separation', async () => {
  const accessibility = await readPreview('assets', 'accessibility.css');
  const brand = await readPreview('assets', 'brand-v2.css');
  const category = await readPreview('assets', 'category-ux.css');

  assert.match(accessibility, /scroll-padding-top: 96px/);
  assert.match(accessibility, /scroll-margin-top: 76px/);
  assert.match(accessibility, /touch-action: manipulation/);
  assert.match(brand, /\.products-toggle \{[\s\S]*?min-width: 44px;[\s\S]*?min-height: 44px/);
  assert.match(brand, /\.menu-btn \{[\s\S]*?min-width: 44px;[\s\S]*?min-height: 44px/);
  assert.match(brand, /\[data-site-header\] \{[\s\S]*?display: contents/);
  assert.match(category, /\.filter-chip \{[\s\S]*?min-height: 44px/);
  assert.match(category, /bottom: calc\(12px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(category, /has-category-mobile-quote \.whatsapp-float[\s\S]*?bottom: calc\(220px/);
  assert.match(category, /has-category-mobile-quote \.back-top[\s\S]*?bottom: calc\(160px/);
});

test('Inquiry UX requires a question and one contact, and enables optimized reference uploads', async () => {
  const quote = await readPreview('quote', 'index.html');
  const runtime = await readPreview('assets', 'quote-preview.js');

  assert.equal((quote.match(/required=""/g) || []).length, 2);
  assert.match(quote, /name="phone" type="tel" inputmode="tel" autocomplete="tel"/);
  assert.match(quote, /name="website" type="url" inputmode="url" autocomplete="url" spellcheck="false"/);
  assert.match(quote, /Optional: up to 4 JPG, PNG or WebP images/);
  assert.match(quote, /accept="image\/jpeg,image\/png,image\/webp" multiple/);
  assert.match(quote, /id="referenceImagePreviews"/);
  assert.match(quote, /Add details/);
  assert.match(quote, /id="formStatus" aria-live="polite" aria-atomic="true"/);
  assert.match(runtime, /submitButton\.textContent = 'Sending…'/);
  assert.match(runtime, /form\.setAttribute\('aria-busy', 'true'\)/);
  assert.match(runtime, /const code = String\(fields\.sku \?\? productCode \?\? ''\)\.trim\(\)\.toUpperCase\(\)/);
  assert.match(runtime, /has_product_code: Boolean\(code\)/);
  assert.match(runtime, /optimizeReferenceImage/);
  assert.match(runtime, /targetImageBytes = 650000/);
  assert.match(runtime, /renderImagePreviews/);
});

test('Issue #27 keeps Preview validation-only and adds a shared browser theme color', async () => {
  const config = await readPreview('assets', 'quote-runtime-config.js');
  const components = await readPreview('assets', 'components.js');
  const home = await readPreview('index.html');

  assert.match(config, /mode: 'validation-only'/);
  assert.match(config, /enableReferenceUploads: true/);
  assert.match(components, /themeColor\.name = 'theme-color'/);
  assert.match(components, /themeColor\.content = '#ffffff'/);
  assert.match(home, /name="msvalidate\.01" content="D213E7787F1AED0C57F6EE1F7C5A2A50"/);
});

test('Production quote enables optimized image attachments and preserves submission safeguards', async () => {
  const quote = await readFile(path.join(root, 'request-quote', 'index.html'), 'utf8');
  const runtime = await readFile(path.join(root, 'assets', 'v2', 'quote-preview.js'), 'utf8');
  const config = await readFile(path.join(root, 'assets', 'v2', 'quote-runtime-config.js'), 'utf8');
  const styles = await readFile(path.join(root, 'assets', 'v2', 'quote-v2.css'), 'utf8');

  assert.match(config, /IS_HAIBU_PRODUCTION_HOST/);
  assert.match(config, /mode: IS_HAIBU_PRODUCTION_HOST \? 'live' : 'validation-only'/);
  assert.match(config, /enableReferenceUploads: true/);
  assert.match(quote, /type="file" name="reference_images"[^>]*multiple/);
  assert.match(quote, /id="referenceImagePreviews"/);
  assert.match(styles, /\.upload-previews/);
  assert.match(runtime, /prepareReferenceImages/);
  assert.match(runtime, /image\/webp/);
  assert.match(runtime, /honeypot\.value = ''/);
  assert.match(runtime, /honeypot\.autocomplete = 'new-password'/);
  assert.match(runtime, /honeypot\.readOnly = true/);
  assert.match(runtime, /payload\.requestId/);
  assert.match(runtime, /Reference:/);
});
