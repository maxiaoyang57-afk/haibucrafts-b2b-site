import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const previewRoot = path.join(root, 'v2-preview');
const origin = 'https://www.haibucrafts.com';
const modified = '2026-08-23';
const catalog = JSON.parse(await readFile(path.join(previewRoot, 'assets', 'product-catalog.json'), 'utf8'));
const holidaySelection = JSON.parse(await readFile(path.join(root, 'scripts', 'data', 'issue-50-holiday-selection.json'), 'utf8'));
const seoMapPath = path.join(previewRoot, 'seo-production-map.json');
const migrationMapPath = path.join(previewRoot, 'production-config', 'file-migration-map.json');
const sitemapPath = path.join(previewRoot, 'production-config', 'sitemap.xml');
const seoMap = JSON.parse(await readFile(seoMapPath, 'utf8'));
const migrationMap = JSON.parse(await readFile(migrationMapPath, 'utf8'));
const issue33ResinSkuMap = {
  RW4252: 'RW26051', RW994: 'RW003223', RW22741: 'RW994', RW002854: 'RW22741',
  RW26439: 'RW2666', RW1620: 'RW2899', RW26051: 'RW002868', RW26412: 'RW20388',
  RW1711: 'RW002854', RW22372: 'RW26386', RW2899: 'RW003422', RW20388: 'RW5806',
  RW1775: 'RW26412', RW003223: 'RW4252', RW2683: 'RW26439', RW5806: 'RW1711',
  RW26386: 'RW1620', RW003422: 'RW22372', RW26189: 'RW26189', RW002859: 'RW002859'
};
const issue37SequinsSkuMap = {
  MA012: 'MA119', MA087: 'MA079', MA109: 'MA118', MA107: 'MA601', MA119: 'MA059', MA127: 'MA131', MA131: 'MA064', MA064: 'MA127', MA302: 'MA107', MA601: 'MA109', MA013: 'MA217', MA602: 'MA225', MA084: 'MA602', MA217: 'MA084', MA118: 'YM109', MA059: 'MA041', MA041: 'MA302', 'YM109-2': 'MA012', MA225: 'MA013'
};
const issue35PolymerSkuMap = {
  YX3531: 'YX048', YX097: 'YX3531', YX626: 'YX3400', YX778: 'YX097', YX3400: 'YX038', YX048: 'YX778'
};
const retirementPath = path.join(root, 'scripts', 'data', 'sequins-ma079-retirement.json');
const retirement = JSON.parse(await readFile(retirementPath, 'utf8'));

if (!catalog.count || catalog.count !== catalog.products.length) {
  throw new Error(`Theme clusters require a non-empty reconciled catalog; found ${catalog.count}/${catalog.products.length}`);
}

const clusters = [
  { slug: 'food-and-treats', name: 'Food & Treat Themes', title: 'Food-Themed Craft Add-ins: Fruit & Bakery', description: 'Source original fruit and bakery craft add-ins across charms, clay slices and resin pieces for wholesale assortments.', intro: 'Build bright produce stories or warm bakery assortments with generic, original motifs rather than licensed characters.', themes: ['fruit', 'bakery'], focusLinks: [['Candy Charms for Slime', '/products/slime-charms/candy-charms-for-slime/'], ['Polymer Clay Sprinkles', '/products/polymer-clay-slices/polymer-clay-sprinkles-wholesale/']] },
  { slug: 'nature-inspired', name: 'Nature-Inspired Themes', title: 'Nature-Inspired Craft Add-ins: Ocean & Floral', description: 'Explore original ocean and floral craft add-ins across wholesale charms, sequins and custom assortments.', intro: 'Ocean and floral directions support color-led, seasonal and giftable ranges across several product formats.', themes: ['ocean', 'floral'] },
  { slug: 'seasonal-and-lifestyle', name: 'Seasonal & Lifestyle Themes', title: 'Seasonal Craft Add-ins: Holiday & Western', description: 'Plan original holiday and western craft assortments for wholesale, private-label and seasonal retail programs.', intro: 'Plan the selling window, palette and generic motif list early. Western is presented as a custom-development direction, not a stock claim.', themes: ['holiday', 'valentines-day-craft-supplies', 'western'] },
  { slug: 'cute-originals', name: 'Cute Original Themes', title: 'Original Cute Themes: Animals & Generic Kawaii', description: 'Source cute animal and generic kawaii-style craft add-ins made from original, non-branded motifs.', intro: 'Rounded forms, expressions and color can create a friendly range while every design remains original and brand-neutral.', themes: ['cute-animal', 'generic-kawaii'] }
];

const themes = [
  { slug: 'fruit', cluster: 'food-and-treats', name: 'Fruit', h1: 'Fruit Charms Wholesale & Fruit Craft Add-ins', title: 'Fruit Charms Wholesale & Craft Add-ins | HAIBUCRAFT', description: 'Source original fruit charms wholesale, fruit polymer clay slices and resin flatbacks for slime, crafts and DIY kits.', lead: 'Fruit themes translate across slime charms, polymer clay slices and resin flatbacks. Build focused strawberry, citrus, peach or cherry stories, or combine several generic fruit motifs in one controlled assortment.', direction: 'Separate realistic produce colors from pastel or candy-inspired treatments. Repeat a limited palette so different materials still read as one collection.', planning: 'List each fruit motif, product code, pack unit and target ratio. Confirm whether every selling unit must contain every design.', uses: ['Slime add-in collections', 'Summer DIY kits', 'Nail and resin craft mixes', 'Private-label packs'], skus: ['YX048','SLM10012','SLM10123','SLM10018','RW4252','RW22741','RW1775'], heroLinks: [['Candy Charms for Slime', '/products/slime-charms/candy-charms-for-slime/'], ['Polymer Clay Sprinkles', '/products/polymer-clay-slices/polymer-clay-sprinkles-wholesale/']], faqs: [['Can several fruit designs share one pack?','Yes. Provide product codes, the selling-unit format and target ratio for review.'],['Are custom fruit colors possible?','Feasibility depends on material, design, quantity and approved color references.'],['Are these pieces edible?','No. They are decorative craft components and must not be represented or used as food.']] },
  { slug: 'bakery', cluster: 'food-and-treats', name: 'Bakery', h1: 'Bakery Charms Wholesale & Mini Food Craft Add-ins', title: 'Bakery Charms Wholesale & Mini Food Add-ins | HAIBUCRAFT', description: 'Source original bakery charms wholesale, cookie resin pieces and mini food craft add-ins for branded assortments.', lead: 'Bakery assortments use generic cookies, pastries, bread shapes and decorating details to create a warm miniature-food story for slime kits, decoden ranges and gift programs.', direction: 'Choose realistic, pastel, frosted or celebratory styling. A limited base palette with a few accents keeps a mixed bakery pack coherent.', planning: 'Specify motif exclusions, finish and approximate scale. Decorative miniature food must be labeled as a non-edible craft component.', uses: ['Dessert slime kits', 'Decoden assortments', 'Party craft packs', 'Seasonal bakery ranges'], skus: ['SLM693','SLM717','SLM10129','RW003422','RW1620','RW003223'], heroLinks: [['Candy Charms for Slime', '/products/slime-charms/candy-charms-for-slime/']], faqs: [['What belongs in a generic bakery theme?','Original cookies, cakes, pastries and decorating motifs can be used without referencing a branded property.'],['Can bakery and fruit designs be combined?','Yes, when size, palette and pack ratios are planned together.'],['How should miniature food pieces be labeled?','Present them as decorative, non-edible craft components with warnings appropriate to the product and market.']] },
  { slug: 'ocean', cluster: 'nature-inspired', name: 'Ocean', h1: 'Ocean Charms Wholesale & Sea-Themed Craft Add-ins', title: 'Ocean Charms Wholesale & Sea Craft Add-ins | HAIBUCRAFT', description: 'Source ocean charms wholesale, seashell sequins, fish shapes and sea-animal resin pieces for bulk programs.', lead: 'Ocean collections can combine shells, fish, turtles, sea plants and abstract water details. The strongest assortments repeat a small palette while varying shape, finish and scale.', direction: 'Define coastal, tropical, deep-sea or pastel styling before selecting product codes. Motif balance matters as much as color.', planning: 'Separate animal, shell and fantasy-adjacent motifs in the brief, and exclude any artwork that resembles a protected character.', uses: ['Summer slime launches', 'Coastal gift assortments', 'Ocean sensory kits', 'Resin and shaker crafts'], skus: ['SLM713','SLM10093','SLM715','SLM10001','SLM10019','RW994','RW2683','MA302','MA601'], faqs: [['Can ocean charms and sequins be sourced together?','Yes. Send product codes and the packing plan so materials can be reviewed as separate or combined selling units.'],['Can I request a specific palette?','Yes. Provide color references and identify which shapes or finishes may vary.'],['Are original sea-animal designs possible?','Custom feasibility can be reviewed from an original brief defining animal, pose, dimensions, colors and finish.']] },
  { slug: 'floral', cluster: 'nature-inspired', name: 'Floral', h1: 'Floral Charms Wholesale & Botanical Craft Add-ins', title: 'Floral Charms Wholesale & Botanical Add-ins | HAIBUCRAFT', description: 'Source floral charms wholesale and develop original botanical craft add-ins with custom colors and private-label packaging.', lead: 'Floral themes can move from simple flower icons to layered blossoms and garden-inspired mixes. Current catalog starting points are shown separately from custom-development ideas.', direction: 'Choose graphic, soft pastel, realistic or folk-inspired styling, then define petal shapes and leaf accents using original artwork.', planning: 'Use product codes for current items. For custom work, provide direction references but commission a distinct final design.', uses: ['Spring craft launches', 'Wedding favor kits', 'Garden-themed slime', 'Soft-color branded packs'], skus: ['SLM10008','SLM10016'], faqs: [['Can you develop a custom floral mix?','Feasibility can be reviewed after flower types, palette, material, size, quantity and packaging are defined.'],['Are all floral motifs currently stocked?','No. This page separates verified catalog products from custom-development possibilities.'],['Can I submit a reference pattern?','References may explain direction, but final artwork must be original and must not copy protected illustrations or branded prints.']] },
  { slug: 'holiday', cluster: 'seasonal-and-lifestyle', name: 'Holiday', h1: 'Christmas & Halloween Craft Charms Wholesale', title: 'Christmas & Halloween Craft Charms Wholesale | HAIBUCRAFT', description: 'Source original, non-branded Christmas and Halloween craft add-ins across slime charms, polymer clay slices, resin cabochons and confetti, with mixed-SKU and packing requirements confirmed by quote.', lead: 'Source original, non-branded Christmas and Halloween craft add-ins across slime charms, polymer clay slices, resin cabochons and confetti, with mixed-SKU and packing requirements confirmed by quote.', direction: 'Plan one selling window at a time and distinguish evergreen seasonal symbols from trend-led artwork.', planning: 'Work backward from arrival date and freeze product codes, artwork, pack format and substitutions before production.', uses: ['Seasonal slime collections', 'Gift bag embellishment assortments', 'Holiday DIY kit fillers', 'Stocking-stuffer craft components'], skus: ['YX626','YX3400','SLM10002','SLM10003','SLM10004','SLM10009','SLM10013','SLM10015','MA012'], faqs: [['How early should a holiday range be planned?','Allow time for quotation, samples, artwork, production, inspection and transport before the required arrival date.'],['Can holiday packs contain several materials?','Yes, but counts, weights, labeling and internal protection should be defined for each material.'],['Do you produce licensed holiday characters?','This sourcing strategy uses original, generic seasonal motifs only.']] },
  { slug: 'western', cluster: 'seasonal-and-lifestyle', name: 'Western', h1: 'Western Charms Wholesale & Custom Craft Add-ins', title: 'Western Charms Wholesale & Custom Add-ins | HAIBUCRAFT', description: 'Develop original western charms and craft add-ins using generic boots, hats, stars, desert and ranch motifs.', lead: 'Western collections can be developed from generic boots, hats, stars, horseshoes, desert plants and earthy color stories. This is a custom-development guide and does not imply that a western SKU is in stock.', direction: 'Choose rustic, bright rodeo, desert sunset or pastel western styling. Avoid logos, team marks, entertainment characters and copied apparel graphics.', planning: 'Provide a prioritized motif list, palette, dimensions, material, finish, quantity and packaging so feasibility can be reviewed.', uses: ['Western party kits', 'Country-inspired slime', 'Desert color assortments', 'Original branded launches'], skus: [], faqs: [['Which motifs support an original western theme?','Generic boots, hats, stars, horseshoes, desert plants and ranch-inspired geometry are useful starting points.'],['Are western designs currently in stock?','No stock claim is made. This page is a custom-development planning resource.'],['Can I send artwork found online?','Use outside images only to explain direction. Final artwork must be original or supplied with documented production rights.']] },
  { slug: 'cute-animal', cluster: 'cute-originals', name: 'Cute Animal', h1: 'Cute Animal Charms Wholesale & Craft Add-ins', title: 'Cute Animal Charms Wholesale | HAIBUCRAFT', description: 'Source cute animal charms wholesale, animal sequins and original friendly creature motifs for craft packs.', lead: 'Cute animal ranges can use frogs, ducks, fish, turtles and butterflies without copying a named character. Consistent eyes, proportions and palette make the range feel designed.', direction: 'Define rounded, miniature, pastel, glossy or nature-led styling and request original expressions and poses.', planning: 'Group products by habitat, palette or season, set ratios by SKU, and review age grading and small-part warnings.', uses: ['Animal slime kits', 'Children’s craft assortments', 'Spring and ocean ranges', 'Friendly branded packs'], skus: ['SLM10005','SLM10022','RW002854','RW26051','RW22372','RW26189','MA107','MA302'], faqs: [['Can I order a mixed animal assortment?','Yes. Identify product codes, pack unit, ratio and whether every animal must appear in each pack.'],['Can you copy a popular animal character?','No. New work must use an original animal design.'],['Which materials are represented?','The verified starting points include resin charms, slime charms and sequins.']] },
  { slug: 'generic-kawaii', cluster: 'cute-originals', name: 'Generic Kawaii', h1: 'Generic Kawaii Charms Wholesale—Original Designs', title: 'Generic Kawaii Charms Wholesale | Original Designs', description: 'Source generic kawaii charms wholesale using original, non-branded cute motifs for slime, decoden and DIY kits.', lead: 'Generic kawaii describes a broad cute visual language, not a specific character or brand. Rounded forms, simple expressions and soft color can create an appealing original collection.', direction: 'Build the brief around shape, mood, color and use case. Never use a famous character name as design shorthand.', planning: 'Record ownership of custom artwork and use exact product codes for catalog items rather than character-like nicknames.', uses: ['Kawaii-style slime add-ins', 'Decoden crafts', 'Pastel DIY kits', 'Original branded ranges'], skus: ['SLM684','SLM712','SLM10005','SLM10022','RW002854','RW22372','MA064','MA041'], faqs: [['What does generic kawaii mean here?','An original cute style built from general visual qualities without using a protected character, logo or branded universe.'],['Can I request a famous-character lookalike?','No. Describe general attributes and develop a distinct original design.'],['Is private-label packaging possible?','Feasibility can be reviewed with artwork, barcode, warning text, pack format and destination requirements.']] }
];

const bySku = new Map(catalog.products.map((product) => [product.sku, product]));
const holidayTheme = themes.find((theme) => theme.slug === 'holiday');
const holidayBaseSkus = [...new Set(Object.values(holidaySelection).flatMap((season) => Object.values(season).flat()))];
const holidayNewSkus = ['RW26774','RW26775','RW26776','RW26777','RW26796','RW26800','RW26813','RW26814','RW26819','YX162','YX3150','YX3461'];
holidayTheme.skus = [...holidayBaseSkus.slice(0, 24), ...holidayNewSkus];
holidayTheme.maxProducts = 36;
holidayTheme.lastModified = '2026-09-23';
holidayTheme.heroLinks = [['Amazon Seller Sourcing Checklist', '/blog/amazon-fba-craft-supplies-sourcing-checklist/']];
holidayTheme.collectionLinks = [
  ['Halloween Slime Charms', '/products/slime-charms/halloween-slime-charms/'],
  ['Christmas Slime Charms', '/products/slime-charms/christmas-slime-charms/']
];
holidayTheme.categoryLinks = [
  ['Slime Charms', '/products/slime-charms/'],
  ['Polymer Clay Slices', '/products/polymer-clay-slices/'],
  ['Polymer Clay Sprinkles', '/products/polymer-clay-slices/polymer-clay-sprinkles-wholesale/'],
  ['Resin Charms', '/products/resin-charms/'],
  ['Sequins & Glitter Confetti', '/products/sequins-glitter-confetti/']
];
for (const theme of themes) {
  theme.skus = theme.skus
    .map((sku) => issue37SequinsSkuMap[sku] || issue35PolymerSkuMap[sku] || issue33ResinSkuMap[sku] || sku)
    .filter((sku) => sku !== retirement.sku);
}
// These codes already use the current catalog numbering.
const valentineTheme = {
  slug: 'valentines-day-craft-supplies',
  cluster: 'seasonal-and-lifestyle',
  name: "Valentine's Day",
  h1: "Wholesale Valentine's Day Craft Supplies",
  title: "Wholesale Valentine's Day Craft Supplies | HAIBUCRAFT",
  description: 'Compare heart resin flatbacks, polymer clay slices, Valentine slime mixes and confetti by SKU for wholesale kits and seasonal retail packs.',
  lead: 'Source heart-shaped craft components for Valentine slime releases, decoden assortments, shaker crafts and retail DIY kits. Compare four material families and request a quote by product code.',
  direction: 'For a slime release, try SLM10060 as a rose, heart and lip mix; its listed pack is 30 g per bag. Use the 5 mm red heart clay slices (YX625) as a small accent, or compare RW26091 for a larger 19 × 16 mm pastel resin focal piece. Keep heart sequins separate when customers need to control sparkle or fill a shaker compartment.',
  planning: 'Choose a focal piece and an accent before deciding the selling unit. If every kit needs one large heart, specify the count per kit separately from the net weight of the filler. Send the destination and target arrival date with your selected codes so sampling, packing and delivery can be reviewed together.',
  uses: ['Valentine slime releases', 'Heart-themed decoden kits', 'Shaker craft packs', 'Seasonal retail assortments'],
  skus: ['SLM10060', 'SLM615', 'YX625', 'YX252', 'RW26091', 'RW1917', 'MA127', 'MA602'],
  faqs: [
    ['Which wholesale Valentine craft components fit a kit with one large heart per pack?', 'Start with RW26091 as the larger resin focal piece. List one heart per retail kit as a piece count and specify any smaller clay or sequin filler separately. Approve a sample before ordering.'],
    ['Can the clay slices and confetti be packed separately?', 'Include each product code and the desired count or net weight per inner bag. HAIBUCRAFT reviews separate packing, MOQ and availability for the selected products by quotation.'],
    ['How do I order a wholesale Valentine assortment?', 'Send the product codes, quantity per SKU, pack format, destination country and target arrival date. Confirm the sample and any allowed substitutions before approving the order.']
  ],
  lastModified: '2026-11-29'
};
themes.push(valentineTheme);

const homeFile = path.join(previewRoot, 'index.html');
const valentineLink = '<a href="/v2-preview/themes/valentines-day-craft-supplies/">Valentine craft supplies</a>';
const home = await readFile(homeFile, 'utf8');
const seasonalLinks = /(<div class="seasonal-links" data-seasonal-entry>[\s\S]*?)(<\/div>)/;
if (!seasonalLinks.test(home)) throw new Error('Missing homepage seasonal links');
if (!home.includes(valentineLink)) await writeFile(homeFile, home.replace(seasonalLinks, `$1${valentineLink}$2`), 'utf8');

const esc = (value) => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const preview = (productionPath) => `/v2-preview${productionPath}`;
const crumb = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name,item], index) => ({ '@type':'ListItem', position:index + 1, name, item:`${origin}${item}` })) });
const pageShell = ({ title, description, productionPath, schema, body }) => `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width,initial-scale=1">\n  <title>${esc(title).replaceAll('&amp;', '&')}</title>\n  <meta name="description" content="${esc(description)}">\n  <meta name="robots" content="noindex,nofollow">\n  <link rel="stylesheet" href="/v2-preview/assets/site-v2.css">\n  <link rel="stylesheet" href="/v2-preview/assets/site-v2-fixes.css">\n  <link rel="stylesheet" href="/v2-preview/assets/theme-clusters.css">\n  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>\n</head>\n<body data-page="themes">\n  <div data-site-header></div>\n  <main>${body}</main>\n  <div data-site-footer></div>\n  <script src="/v2-preview/assets/components.js"></script>\n  <script src="/v2-preview/assets/site-v2.js"></script><script src="/v2-preview/assets/inquiry-experience.js?v=20260929-simple" defer></script>\n</body>\n</html>\n`;
const productCard = (product) => `<article class="theme-product-card"><a href="${product.previewPath}"><img src="${product.image}" width="800" height="800" loading="lazy" decoding="async" alt="${esc(product.title)}, product code ${esc(product.sku)}"></a><div><span>${esc(product.categoryLabel)} · ${esc(product.sku)}</span><h3><a href="${product.previewPath}">${esc(product.title)}</a></h3></div></article>`;
const themeCard = (theme) => `<a class="theme-link-card" href="${preview(`/themes/${theme.slug}/`)}"><span>Original wholesale theme</span><h2>${esc(theme.name)}</h2><p>${esc(theme.description)}</p><strong>Explore ${esc(theme.name)} →</strong></a>`;

function upsertRoute(route) {
  const existing = seoMap.routes.find((item) => item.productionPath === route.productionPath);
  if (existing) Object.assign(existing, route); else seoMap.routes.push(route);
  const source = route.previewPath === '/v2-preview/themes/' ? 'v2-preview/themes/index.html' : `v2-preview${route.productionPath}index.html`;
  const destination = route.productionPath === '/themes/' ? 'themes/index.html' : `${route.productionPath.slice(1)}index.html`;
  const page = { source, destination, action: 'create', productionPath: route.productionPath, generatedTheme: true };
  const existingPage = migrationMap.pages.find((item) => item.productionPath === route.productionPath);
  if (existingPage) Object.assign(existingPage, page); else migrationMap.pages.push(page);
}

const themeRoot = path.join(previewRoot, 'themes');
await mkdir(themeRoot, { recursive: true });
const libraryBody = `<section class="theme-hero"><div class="container"><div class="breadcrumbs"><a href="/v2-preview/">Home</a> / Themes</div><span class="eyebrow">Original Theme Library</span><h1>Wholesale Craft Themes for Original Product Collections</h1><p>Explore ${themes.length} buyer-led themes across four clusters. Each page uses generic, non-branded concepts and links to verified catalog products or clearly identified custom development.</p></div></section><section class="section"><div class="container"><div class="cluster-grid">${clusters.map((cluster) => `<article class="cluster-card"><span>Theme cluster</span><h2><a href="${preview(`/themes/${cluster.slug}/`)}">${esc(cluster.name)}</a></h2><p>${esc(cluster.intro)}</p><div>${cluster.themes.map((slug) => { const theme=themes.find((item)=>item.slug===slug); return `<a href="${preview(`/themes/${slug}/`)}">${esc(theme.name)}</a>`; }).join('')}</div></article>`).join('')}</div></div></section><section class="section alt"><div class="container"><div class="section-head"><span class="eyebrow">Search by theme</span><h2>Eight original sourcing directions</h2></div><div class="theme-card-grid">${themes.map(themeCard).join('')}</div></div></section><section class="section"><div class="container"><div class="cta"><div><h2>Need an original theme for your brand?</h2><p>Send the motif direction, intended use, quantity, packaging and destination. Do not submit protected characters or logos.</p></div><a class="btn btn-primary" href="/v2-preview/quote/?source=themes-index">Request a Theme Quote</a></div></div></section>`;
await writeFile(path.join(themeRoot,'index.html'), pageShell({ title:'Wholesale Craft Themes & Original Add-ins | HAIBUCRAFT', description:'Explore original wholesale fruit, bakery, ocean, floral, holiday, Valentine, western, cute animal and generic kawaii craft themes.', productionPath:'/themes/', schema:{'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:'Wholesale Craft Themes',url:`${origin}/themes/`,dateModified:modified},crumb([['Home','/'],['Themes','/themes/']])]}, body:libraryBody }), 'utf8');
upsertRoute({ previewPath:'/v2-preview/themes/', productionPath:'/themes/', title:'Wholesale Craft Themes & Original Add-ins | HAIBUCRAFT', description:'Explore original wholesale fruit, bakery, ocean, floral, holiday, Valentine, western, cute animal and generic kawaii craft themes.', type:'website', index:true, generatedTheme:true, lastModified:modified });

for (const cluster of clusters) {
  const productionPath = `/themes/${cluster.slug}/`;
  const selected = cluster.themes.map((slug) => themes.find((theme) => theme.slug === slug));
  const focusLinks = cluster.focusLinks?.length ? `<section class="section alt"><div class="container"><div class="section-head"><span class="eyebrow">Focused slime collection</span><h2>Candy, mini food and fruit charms for slime.</h2><p>Use the dedicated slime-only collection when the buying brief is specifically for candy charms, snack shapes or fruit-candy add-ins.</p></div><div class="actions">${cluster.focusLinks.map(([label, href]) => `<a class="btn btn-primary" href="${preview(href)}">Browse ${esc(label)}</a>`).join('')}</div></div></section>` : '';
  const body = `<section class="theme-hero"><div class="container"><div class="breadcrumbs"><a href="/v2-preview/">Home</a> / <a href="/v2-preview/themes/">Themes</a> / ${esc(cluster.name)}</div><span class="eyebrow">Wholesale Theme Cluster</span><h1>${esc(cluster.title)}</h1><p>${esc(cluster.intro)}</p></div></section><section class="section"><div class="container"><div class="theme-card-grid">${selected.map(themeCard).join('')}</div></div></section>${focusLinks}<section class="section alt"><div class="container"><div class="originality-note"><h2>Original-design rule</h2><p>Describe motif, palette, proportion and mood. Protected characters, logos, branded patterns and copied artwork are outside these collections.</p></div></div></section>`;
  const directory = path.join(themeRoot, cluster.slug); await mkdir(directory,{recursive:true});
  await writeFile(path.join(directory,'index.html'), pageShell({ title:`${cluster.title} | HAIBUCRAFT`, description:cluster.description, productionPath, schema:{'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:cluster.title,description:cluster.description,url:`${origin}${productionPath}`,dateModified:modified},crumb([['Home','/'],['Themes','/themes/'],[cluster.name,productionPath]])]}, body }), 'utf8');
  upsertRoute({ previewPath:preview(productionPath), productionPath, title:`${cluster.title} | HAIBUCRAFT`, description:cluster.description, type:'website', index:true, generatedTheme:true, lastModified:modified });
}

for (const theme of themes) {
  const cluster = clusters.find((item) => item.slug === theme.cluster);
  const products = theme.skus.map((sku) => { if (!bySku.has(sku)) throw new Error(`Unknown theme SKU ${sku}`); return bySku.get(sku); });
  const productionPath = `/themes/${theme.slug}/`;
  const displayProducts = products.slice(0, theme.maxProducts || 8);
  const productSection = displayProducts.length ? `<div class="theme-product-grid">${displayProducts.map(productCard).join('')}</div>` : `<div class="custom-only"><h3>Custom-development theme</h3><p>No current catalog SKU is represented as a western stock item. Send an original motif brief for feasibility review.</p></div>`;
  const collectionLinks = theme.collectionLinks?.length ? `<section class="section alt"><div class="container"><div class="section-head"><span class="eyebrow">Seasonal collection paths</span><h2>Shop the dedicated seasonal buying pages.</h2><p>Keep slime assortments slime-only, then use these focused pages for the seasonal SKU shortlist and inquiry context.</p></div><div class="actions">${theme.collectionLinks.map(([label, href]) => `<a class="btn btn-light" href="${preview(href)}">${esc(label)}</a>`).join('')}</div></div></section>` : '';
  const categoryLinks = theme.categoryLinks?.length ? `<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">Four-category holiday hub</span><h2>Choose the material that fits your assortment.</h2></div><div class="actions">${theme.categoryLinks.map(([label, href]) => `<a class="btn btn-light" href="${preview(href)}">${esc(label)}</a>`).join('')}</div></div></section>` : '';
  const heroLinks = theme.heroLinks?.map(([label, href]) => `<a class="btn btn-light" href="${preview(href)}">${esc(label)}</a>`).join('') || '';
  const faq = {'@type':'FAQPage',mainEntity:theme.faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))};
  const body = `<section class="theme-hero"><div class="container"><div class="breadcrumbs"><a href="/v2-preview/">Home</a> / <a href="/v2-preview/themes/">Themes</a> / <a href="${preview(`/themes/${cluster.slug}/`)}">${esc(cluster.name)}</a> / ${esc(theme.name)}</div><span class="eyebrow">Original non-branded theme</span><h1>${esc(theme.h1)}</h1><p>${esc(theme.lead)}</p><div class="theme-hero-actions"><a class="btn btn-primary" href="#products">${products.length ? 'Browse verified products' : 'Review custom direction'}</a><a class="btn btn-light" href="/v2-preview/quote/?source=theme&amp;theme=${theme.slug}">Request a Quote</a>${heroLinks}</div></div></section><section class="section"><div class="container"><div class="theme-copy-grid"><article><span class="eyebrow">Design direction</span><h2>Build a clear ${esc(theme.name.toLowerCase())} range</h2><p>${esc(theme.direction)}</p></article><article><span class="eyebrow">Buyer brief</span><h2>Control the assortment</h2><p>${esc(theme.planning)}</p></article></div><ul class="use-case-list">${theme.uses.map((use)=>`<li>${esc(use)}</li>`).join('')}</ul></div></section>${collectionLinks}${categoryLinks}<section class="section alt" id="products"><div class="container"><div class="section-head"><span class="eyebrow">${displayProducts.length ? 'Verified catalog starting points' : 'Custom sourcing direction'}</span><h2>${displayProducts.length ? `${displayProducts.length} products related to ${esc(theme.name.toLowerCase())}` : 'Develop an original western assortment'}</h2><p>Product codes indicate real catalog entries. Custom concepts and availability are confirmed only during quotation.</p></div>${productSection}</div></section><section class="section"><div class="container"><div class="section-head"><span class="eyebrow">Buyer FAQ</span><h2>${esc(theme.name)} sourcing questions</h2></div><div class="faq-grid">${theme.faqs.map(([q,a])=>`<article class="faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`).join('')}</div><div class="originality-note"><h2>Original and non-branded by design</h2><p>Use generic motifs and original artwork. Do not request protected characters, logos, team marks or copied patterns.</p></div></div></section>`;
  const directory = path.join(themeRoot, theme.slug); await mkdir(directory,{recursive:true});
  const itemList = {'@type':'ItemList',numberOfItems:displayProducts.length,itemListElement:displayProducts.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.title,url:`${origin}${p.productionPath}`}))};
  await writeFile(path.join(directory,'index.html'), pageShell({ title:theme.title, description:theme.description, productionPath, schema:{'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:theme.h1,description:theme.description,url:`${origin}${productionPath}`,dateModified:(theme.lastModified || modified),mainEntity:itemList},crumb([['Home','/'],['Themes','/themes/'],[cluster.name,`/themes/${cluster.slug}/`],[theme.name,productionPath]]),faq]}, body }), 'utf8');
  upsertRoute({ previewPath:preview(productionPath), productionPath, title:theme.title, description:theme.description, type:'website', index:true, generatedTheme:true, lastModified:(theme.lastModified || modified) });
}

const categoryThemes = {
  'slime-charms': ['fruit','bakery','ocean','floral','holiday','cute-animal','generic-kawaii'],
  'polymer-clay-slices': ['fruit','bakery','holiday','generic-kawaii'],
  'resin-charms': ['fruit','bakery','ocean','holiday','cute-animal','generic-kawaii'],
  'sequins-glitter-confetti': ['ocean','floral','holiday','cute-animal','generic-kawaii']
};
for (const [category, slugs] of Object.entries(categoryThemes)) {
  const file = path.join(previewRoot,'products',category,'index.html');
  let html = await readFile(file,'utf8');
  const themeStylesheet = '<link rel="stylesheet" href="/v2-preview/assets/theme-clusters.css">';
  if (!html.includes(themeStylesheet)) html = html.replace('</head>', `${themeStylesheet}</head>`);
  html = html.replace(/<!-- theme-clusters:start -->[\s\S]*?<!-- theme-clusters:end -->/g,'');
  const links = [...slugs, valentineTheme.slug].map((slug)=>themes.find((theme)=>theme.slug===slug)).map((theme)=>`<a href="${preview(`/themes/${theme.slug}/`)}"><strong>${esc(theme.name)}</strong><span>${esc(theme.description)}</span></a>`).join('');
  const section = `<!-- theme-clusters:start --><section class="section alt theme-links-section"><div class="container"><div class="section-head"><span class="eyebrow">Shop by original theme</span><h2>Build a coordinated assortment around buyer search themes.</h2><p>These selective links connect this catalog to relevant, generic and non-branded sourcing directions.</p></div><div class="theme-inline-links">${links}</div><p class="theme-library-link"><a href="/v2-preview/themes/">View all theme clusters →</a></p></div></section><!-- theme-clusters:end -->`;
  const marker = '<section class="section" id="specifications">';
  if (html.includes(marker)) html = html.replace(marker, `${section}${marker}`);
  else if (/<\/main>/i.test(html)) html = html.replace(/<\/main>/i, `${section}</main>`);
  else throw new Error(`Missing category insertion marker: ${category}`);
  await writeFile(file, html, 'utf8');
}

if (!migrationMap.sharedAssets.some((asset)=>asset.source==='v2-preview/assets/theme-clusters.css')) migrationMap.sharedAssets.push({source:'v2-preview/assets/theme-clusters.css',destination:'assets/v2/theme-clusters.css'});
migrationMap.version = modified;
await writeFile(seoMapPath,`${JSON.stringify(seoMap,null,2)}\n`,'utf8');
await writeFile(migrationMapPath,`${JSON.stringify(migrationMap,null,2)}\n`,'utf8');
const urls = seoMap.routes.filter((route)=>route.index).map((route)=>`  <url><loc>${origin}${route.productionPath}</loc><lastmod>${route.lastModified || '2026-08-21'}</lastmod></url>`);
await writeFile(sitemapPath,`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,'utf8');
console.log(`Generated ${clusters.length} theme clusters and ${themes.length} theme pages from exact SKU mappings.`);
