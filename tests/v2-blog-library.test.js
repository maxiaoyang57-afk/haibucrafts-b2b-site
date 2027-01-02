import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const previewRoot = path.join(root, 'v2-preview');

test('blog library publishes thirty-two linked buyer resources', async () => {
  const seoMap = JSON.parse(await readFile(path.join(previewRoot, 'seo-production-map.json'), 'utf8'));
  const routes = seoMap.routes.filter((route) => route.generatedBlog);
  assert.equal(routes.length, 32);

  const hub = await readFile(path.join(previewRoot, 'blog', 'index.html'), 'utf8');
  assert.equal((hub.match(/class="blog-guide-card"/g) || []).length, 32);

  for (const route of routes) {
    const relative = route.previewPath.slice('/v2-preview/'.length);
    const file = path.join(previewRoot, relative, 'index.html');
    await access(file);
    const html = await readFile(file, 'utf8');
    assert.match(html, /type="application\/ld\+json"/);
    assert.match(html, /"@type":"BlogPosting"/);
    const slug = path.basename(relative);
    const interactive = ['sequin-size-chart-shaker-cards', 'bulk-polymer-clay-sprinkles-kit-packing'].includes(slug);
    if (slug === 'resin-cabochons-for-hair-clips') {
      assert.ok(html.includes('<article class="buyer-note"'));
      assert.ok(html.includes('<output aria-live="polite">49 identical pairs'));
      assert.ok(html.includes('src="/v2-preview/assets/hair-clip-pairs.js"'));
      await access(path.join(previewRoot, 'assets/hair-clip-pairs.js'));
      assert.ok(hub.includes(route.previewPath));
      assert.ok(html.includes('rw979-spotted-dog-resin-flatbacks-rw979/'));
      assert.ok(html.includes('rw1917-dessert-resin-flatback-mix-in-100-piece-bags/'));
    } else if (interactive) {
      assert.ok(html.includes('<article class="guide-math"'));
      assert.ok(html.includes('<div class="gdm-copy">'));
      assert.ok(html.includes('src="/v2-preview/assets/buying-guides-20261217.js"'));
      assert.ok(hub.includes(route.previewPath));
    } else {
      assert.match(html, /class="blog-article-body"/);
    }
    const inquirySources = {
      'bulk-sequins-pieces-per-gram': 'sequin-count-guide',
      'spring-shaker-card-sequin-mixes': 'spring-shaker-cards',
      'sequin-size-chart-shaker-cards': 'sequin-size-chart',
      'bulk-polymer-clay-sprinkles-kit-packing': 'polymer-clay-kit-packing',
      'flower-slime-add-ins': 'flower-slime-guide',
      'slime-add-ins-sample-test': 'slime-add-in-sampling',
      'ocean-phone-case-charm-video': 'ocean-phone-case-video',
      'wholesale-resin-charms-for-phone-cases': 'phone-case-resin-charms-guide',
      'keychain-bag-charm-components-sourcing-guide': 'keychain-components-guide',
      'source-craft-supplies-from-reference-photos': 'photo-sourcing-guide',
      'strawberry-polymer-clay-slices-wholesale': 'strawberry-slices-blog',
      'polymer-clay-slice-buying-guide': 'polymer-liquid-samples'
    };
    if (slug === 'how-to-choose-bulk-slime-supplies') {
      assert.ok(hub.includes(route.previewPath));
      assert.ok(html.includes('200 standard bags'));
      assert.ok(html.includes('yx053-dragon-fruit-polymer-clay-slices-for-bulk-craft-sourcing-yx053/'));
      assert.ok(html.includes('slm26529-wholesale-christmas-slime-filler-mix-with-polymer-clay-sprinkles-resin-gingerbread-charms/'));
    }
    if (slug === 'reliable-wholesale-craft-supplier-china') {
      assert.ok(hub.includes(route.previewPath));
      assert.ok(html.includes('yx3194-rainbow-cloud-polymer-clay-mix-for-bulk-orders/'));
      assert.ok(html.includes('ma084-holographic-hollow-star-sequins/'));
      assert.ok(html.includes('1,200 g'));
    }
    if (slug === 'bulk-sequins-pieces-per-gram') {
      assert.ok(hub.includes(route.previewPath));
      assert.ok(html.includes('product_code=MA059'));
      assert.ok(html.includes('ma059-rainbow-star-glitter-confetti/'));
      assert.ok(html.includes('595 complete kits'));
    }
    if (slug === 'spring-shaker-card-sequin-mixes') {
      assert.ok(hub.includes(route.previewPath));
      assert.ok(html.includes('product_code=MA602'));
      assert.ok(html.includes('ma602-pastel-mini-heart-sequins/'));
      assert.ok(html.includes('ma601-pastel-butterfly-confetti-bowl/'));
      assert.ok(html.includes('ma274-mixed-round-craft-confetti-sequins/'));
    }
    if (slug === 'flower-slime-add-ins') {
      assert.match(html, /product_code=SLM10008/);
      assert.match(html, /120 large flowers plus 240 g/);
      assert.match(html, /slm10008-pastel-flower-slime-charm-mix\//);
    }
    assert.match(html, new RegExp(`source=${inquirySources[slug] || 'blog'}(?:&amp;|")`));
  }
});

test('seasonal planning checklist is singular and its sticky card keeps the CTA above clipped overflow', async () => {
  const article = await readFile(path.join(previewRoot, 'blog', 'seasonal-craft-assortment-planning', 'index.html'), 'utf8');
  const checklist = article.match(/<ul class="checklist">([\s\S]*?)<\/ul>/)?.[1] ?? '';
  const styles = await readFile(path.join(root, 'assets', 'v2', 'blog-library.css'), 'utf8');

  assert.equal((checklist.match(/<li>/g) || []).length, 6);
  assert.equal((checklist.match(/Shipping responsibility/g) || []).length, 1);
  assert.match(styles, /\.blog-checklist-card\{[^}]*isolation:isolate;overflow:hidden/);
  assert.match(styles, /\.blog-checklist-card \.btn\{position:relative;z-index:1/);
});
