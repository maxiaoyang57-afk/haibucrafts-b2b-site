import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const root = process.cwd();
const previewRoot = path.join(root, 'v2-preview');

const read = (relativePath) => readFile(path.join(previewRoot, relativePath), 'utf8');
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function structuredData(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
}

test('homepage identifies the HAIBUCRAFT website and organization', async () => {
  const graphs = structuredData(await read('index.html')).flatMap((entry) => entry['@graph'] || [entry]);
  const website = graphs.find((entry) => entry['@type'] === 'WebSite');
  const organization = graphs.find((entry) => entry['@type'] === 'Organization');
  assert.equal(website?.name, 'HAIBUCRAFT');
  assert.equal(website?.publisher?.['@id'], 'https://www.haibucrafts.com/#organization');
  assert.equal(organization?.email, 'sales@haibucrafts.com');
  assert.equal(organization?.address?.addressLocality, 'Yiwu');
});

test('all buyer guides show matching author and scope-review information', async () => {
  const blogRoot = path.join(previewRoot, 'blog');
  const directories = (await readdir(blogRoot, { withFileTypes: true })).filter((entry) => entry.isDirectory());
  assert.equal(directories.length, 32);

  for (const directory of directories) {
    const html = await read(path.join('blog', directory.name, 'index.html'));
    const posting = structuredData(html).find((entry) => entry['@type'] === 'BlogPosting');
    assert.equal(posting?.author?.name, 'HAIBUCRAFT Buyer Resources');
    assert.equal(posting?.author?.url, 'https://www.haibucrafts.com/about/editorial-policy/');
    if (directory.name === 'reliable-wholesale-craft-supplier-china') {
      assert.equal(posting.reviewedBy, undefined);
      assert.equal(posting.datePublished, '2027-01-02');
      assert.equal(posting.dateModified, '2027-01-02');
      assert.ok(html.includes('By <a href="/v2-preview/about/editorial-policy/">HAIBUCRAFT Buyer Resources</a>'));
      assert.ok(html.includes('Updated January 2, 2027'));
      assert.doesNotMatch(html, /Scope reviewed by/);
      continue;
    }
    if (directory.name === 'bulk-sequins-pieces-per-gram') {
      assert.equal(posting.reviewedBy, undefined);
      assert.equal(posting.datePublished, '2026-12-28');
      assert.equal(posting.dateModified, '2026-12-28');
      assert.ok(html.includes('By <a href="/v2-preview/about/editorial-policy/">HAIBUCRAFT Buyer Resources</a>'));
      assert.ok(html.includes('Updated December 28, 2026'));
      assert.doesNotMatch(html, /Scope reviewed by/);
      continue;
    }
    if (directory.name === 'spring-shaker-card-sequin-mixes') {
      assert.equal(posting.reviewedBy, undefined);
      assert.equal(posting.datePublished, '2026-12-25');
      assert.equal(posting.dateModified, '2026-12-25');
      assert.ok(html.includes('By <a href="/v2-preview/about/editorial-policy/">HAIBUCRAFT Buyer Resources</a>'));
      assert.ok(html.includes('Updated December 25, 2026'));
      assert.doesNotMatch(html, /Scope reviewed by/);
      continue;
    }
    if (directory.name === 'how-to-choose-bulk-slime-supplies') {
      assert.equal(posting.reviewedBy, undefined);
      assert.equal(posting.datePublished, '2026-12-22');
      assert.equal(posting.dateModified, '2026-12-22');
      assert.ok(html.includes('By <a href="/v2-preview/about/editorial-policy/">HAIBUCRAFT Buyer Resources</a>'));
      assert.ok(html.includes('Updated December 22, 2026'));
      assert.doesNotMatch(html, /Scope reviewed by/);
      continue;
    }
    if (directory.name === 'resin-cabochons-for-hair-clips') {
      assert.equal(posting.reviewedBy, undefined);
      assert.equal(posting.datePublished, '2026-12-20');
      assert.equal(posting.dateModified, '2026-12-20');
      assert.ok(html.includes('By <a href="/v2-preview/about/editorial-policy/">HAIBUCRAFT Buyer Resources</a>'));
      assert.ok(html.includes('<time datetime="2026-12-20">December 20, 2026</time>'));
      assert.doesNotMatch(html, /Scope reviewed by/);
      continue;
    }
    if (['sequin-size-chart-shaker-cards', 'bulk-polymer-clay-sprinkles-kit-packing'].includes(directory.name)) {
      assert.equal(posting.reviewedBy, undefined);
      assert.equal(posting.datePublished, '2026-12-17');
      assert.equal(posting.dateModified, '2026-12-17');
      assert.ok(html.includes('By <b><a href="/v2-preview/about/editorial-policy/">HAIBUCRAFT Buyer Resources</a></b>'));
      assert.ok(html.includes('<time datetime="2026-12-17">December 17, 2026</time>'));
      assert.doesNotMatch(html, /Scope reviewed by/);
      continue;
    }
    const isPhoneCase = ['wholesale-resin-charms-for-phone-cases', 'ocean-phone-case-charm-video'].includes(directory.name);
    const isPhoto = directory.name === 'source-craft-supplies-from-reference-photos';
    const isKeychain = directory.name === 'keychain-bag-charm-components-sourcing-guide';
    const isStrawberry = directory.name === 'strawberry-polymer-clay-slices-wholesale';
    const isFamilyChristmas = directory.name === 'christmas-family-diy-gift-materials';
    const isFlowerGuide = directory.name === 'flower-slime-add-ins';
    const isSamplingGuide = directory.name === 'slime-add-ins-sample-test';
    const isPackingGuide = directory.name === 'craft-supply-piece-count-net-weight';
    const isOctoberArticle = ['craft-supply-reorder-version-control', 'craft-supply-piece-count-net-weight'].includes(directory.name);
    assert.equal(posting?.reviewedBy?.name, ['custom-resin-polymer-clay-development-process', 'polymer-clay-slice-buying-guide'].includes(directory.name) || isFlowerGuide || isSamplingGuide || isOctoberArticle || isFamilyChristmas || isStrawberry || isKeychain || isPhoto || isPhoneCase ? undefined : 'HAIBUCRAFT Product & Quality Coordination');
    const isIssue50Seasonal = directory.name.includes('halloween-slime-charms-wholesale-buying-guide') || directory.name.includes('christmas-slime-charms-wholesale-buying-guide');
    const isResinGuide = directory.name === 'resin-charms-wholesale-buying-guide';
    const isPolymerGuide = directory.name === 'polymer-clay-slice-buying-guide';
    const isCustomDevelopmentGuide = directory.name === 'custom-resin-polymer-clay-development-process';
    const isAmazonSellerGuide = directory.name === 'amazon-fba-craft-supplies-sourcing-checklist';
    assert.equal(posting?.dateModified, isFlowerGuide ? '2026-12-14' : isPackingGuide || isSamplingGuide ? '2026-11-29' : isResinGuide ? '2026-11-28' : isPhoneCase ? '2026-11-12' : isKeychain ? '2026-11-10' : isPhoto ? '2026-11-10' : isStrawberry ? '2026-11-09' : isFamilyChristmas ? '2026-11-05' : isOctoberArticle ? '2026-10-17' : isCustomDevelopmentGuide ? '2026-10-14' : isAmazonSellerGuide ? '2026-09-23' : isPolymerGuide ? '2026-11-09' : isIssue50Seasonal ? '2026-09-09' : '2026-08-06');
    assert.match(html, /By <a href="\/v2-preview\/about\/editorial-policy\/">HAIBUCRAFT Buyer Resources<\/a>/);
    if (isCustomDevelopmentGuide || isFlowerGuide || isSamplingGuide || isOctoberArticle || isPolymerGuide || isFamilyChristmas || isStrawberry || isKeychain || isPhoto || isPhoneCase) assert.doesNotMatch(html, /Scope reviewed by/);
    else assert.match(html, /Scope reviewed by/);
    assert.match(html, isFlowerGuide ? /Updated December 14, 2026/ : isPackingGuide || isSamplingGuide ? /Updated November 29, 2026/ : isPhoneCase ? /Updated November 12, 2026/ : isKeychain ? /Updated November 10, 2026/ : isPhoto ? /Updated November 10, 2026/ : isStrawberry ? /Updated November 9, 2026/ : isFamilyChristmas ? /Updated November 5, 2026/ : isOctoberArticle ? /Updated October 17, 2026/ : isCustomDevelopmentGuide ? /Updated October 14, 2026/ : isAmazonSellerGuide ? /Last reviewed September 23, 2026/ : isPolymerGuide ? /Updated November 9, 2026/ : isResinGuide ? /Last reviewed October 19, 2026/ : isIssue50Seasonal ? /Last reviewed September 9, 2026/ : /Last reviewed August 6, 2026/);
  }
});

test('editorial policy is indexable in the production package and linked from About', async () => {
  const policy = await read(path.join('about', 'editorial-policy', 'index.html'));
  const about = await read(path.join('about', 'index.html'));
  const seoMap = JSON.parse(await read('seo-production-map.json'));
  const migrationMap = JSON.parse(await read(path.join('production-config', 'file-migration-map.json')));
  const sitemap = await read(path.join('production-config', 'sitemap.xml'));

  assert.match(policy, /Content owner/);
  assert.match(policy, /Review boundary/);
  assert.match(policy, /Updates and corrections/);
  assert.match(about, /data-editorial-trust/);
  assert.ok(seoMap.routes.some((route) => route.productionPath === '/about/editorial-policy/' && route.index));
  assert.ok(migrationMap.pages.some((page) => page.productionPath === '/about/editorial-policy/'));
  assert.match(sitemap, /https:\/\/www\.haibucrafts\.com\/about\/editorial-policy\//);
});

test('category source titles are concise and match approved search intent', async () => {
  const expected = new Map([
    ['products/slime-charms/index.html', 'Wholesale Slime Charms in Bulk | HAIBUCRAFT'],
    ['products/polymer-clay-slices/index.html', 'Polymer Clay Slices Wholesale & Bulk Sprinkles | HAIBUCRAFT'],
    ['products/resin-charms/index.html', 'Resin Charms Wholesale & Bulk Flatbacks | HAIBUCRAFT']
  ]);

  for (const [file, title] of expected) {
    const html = await read(file);
    const renderedTitle = escapeHtml(title);
    assert.match(html, new RegExp(`<title>${escapeRegex(renderedTitle)}</title>`));
    assert.ok(title.length >= 25 && title.length <= 65);
  }
});

test('optimized category hubs load responsive related-product image styling', async () => {
  const categoryFiles = [
    'products/slime-charms/index.html',
    'products/polymer-clay-slices/index.html',
    'products/resin-charms/index.html'
  ];
  const stylesheet = await read('assets/product-detail.css');

  assert.match(stylesheet, /\.product-related-card img\s*\{[^}]*width:\s*132px;[^}]*height:\s*132px;[^}]*object-fit:\s*cover;/s);
  assert.match(stylesheet, /@media \(max-width:\s*520px\)[\s\S]*?\.product-related-card img\s*\{[^}]*width:\s*108px;[^}]*height:\s*108px;/s);

  for (const file of categoryFiles) {
    const html = await read(file);
    assert.match(html, /<link rel="stylesheet" href="\/v2-preview\/assets\/product-detail\.css">/);
    assert.match(html, /class="product-related-grid"/);
    assert.match(html, /class="product-related-card"/);
  }
});

test('all category theme-link sections load their responsive card styling', async () => {
  const categoryFiles = [
    'products/slime-charms/index.html',
    'products/polymer-clay-slices/index.html',
    'products/resin-charms/index.html',
    'products/sequins-glitter-confetti/index.html'
  ];
  const stylesheet = await read('assets/theme-clusters.css');

  assert.match(stylesheet, /\.theme-inline-links\{display:grid;/);
  assert.match(stylesheet, /\.theme-product-card img\{[^}]*width:100%;height:auto;aspect-ratio:1;/);
  assert.match(stylesheet, /@media\(max-width:620px\)[\s\S]*?\.theme-inline-links[^}]*grid-template-columns:1fr/);

  for (const file of categoryFiles) {
    const html = await read(file);
    assert.match(html, /<link rel="stylesheet" href="\/v2-preview\/assets\/theme-clusters\.css">/);
    assert.match(html, /class="theme-inline-links"/);
  }
});

test('buyer-facing product imagery resets intrinsic height attributes', async () => {
  const homeStylesheet = await read('assets/home-v2.css');
  const sharedStylesheet = await read('assets/site-v2-fixes.css');
  assert.match(homeStylesheet, /\.home-product-card>img\{[^}]*width:100%;height:auto;aspect-ratio:1;object-fit:contain;/);
  assert.match(homeStylesheet, /\.category-visual-card img\{[^}]*width:100%;height:auto;aspect-ratio:4\/3;/);
  assert.match(sharedStylesheet, /\.product-card-v2 img\{[^}]*width:100%;height:auto;aspect-ratio:1\/1;/);
});

test('seasonal slime collection pages use real catalog products and indexable production routes', async () => {
  const seoMap = JSON.parse(await read('seo-production-map.json'));
  const sitemap = await read(path.join('production-config', 'sitemap.xml'));
  const collections = [
    ['halloween-slime-charms', 'Halloween Slime Charms Wholesale'],
    ['christmas-slime-charms', 'Christmas Slime Charms Wholesale']
  ];

  for (const [slug, h1] of collections) {
    const html = await read(path.join('products', 'slime-charms', slug, 'index.html'));
    const productionPath = `/products/slime-charms-wholesale/${slug}/`;
    assert.match(html, new RegExp(`<h1>${h1}</h1>`));
    assert.match(html, /"@type":"ItemList"/);
    assert.match(html, /class="seasonal-product-media"/);
    assert.match(html, /\.seasonal-product-media\s*\{[^}]*aspect-ratio:\s*1\s*\/\s*1;[^}]*overflow:\s*hidden;/s);
    assert.match(html, /\.seasonal-product-media img\s*\{[^}]*width:\s*100%;[^}]*height:\s*100%;[^}]*object-fit:\s*cover;[^}]*object-position:\s*center;/s);
    assert.match(html, /\.product-card-v2\s*\{[^}]*height:\s*100%;/s);
    assert.match(html, /\.product-card-actions\s*\{[^}]*margin-top:\s*auto;/s);
    if (slug === 'christmas-slime-charms') {
      assert.match(html, /7 catalog SKUs for christmas sourcing/);
      assert.match(html, />SLM26529<\/span>/);
      assert.match(html, /Get Christmas Range Quote/);
      assert.match(html, /target arrival date/i);
    }
    assert.ok(seoMap.routes.some((route) => route.productionPath === productionPath && route.index === true));
    assert.equal(sitemap.split(`<loc>https://www.haibucrafts.com${productionPath}</loc>`).length - 1, 1);
  }
});
