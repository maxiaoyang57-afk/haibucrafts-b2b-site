import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const previewRoot = path.join(root, 'v2-preview');
const origin = 'https://www.haibucrafts.com';
const seoMapPath = path.join(previewRoot, 'seo-production-map.json');
const migrationMapPath = path.join(previewRoot, 'production-config', 'file-migration-map.json');
const sitemapPath = path.join(previewRoot, 'production-config', 'sitemap.xml');
const catalogPath = path.join(previewRoot, 'assets', 'product-catalog.json');

const catalog = JSON.parse(await readFile(catalogPath, 'utf8'));
const seoMap = JSON.parse(await readFile(seoMapPath, 'utf8'));
const migrationMap = JSON.parse(await readFile(migrationMapPath, 'utf8'));
let sitemap = await readFile(sitemapPath, 'utf8');

if (!catalog.count || catalog.count !== catalog.products.length) {
  throw new Error(`SEO growth sprint requires a non-empty reconciled catalog; found ${catalog.count}/${catalog.products.length}`);
}

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

const escapeAttr = escapeHtml;

function replaceFirstRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`SEO growth sprint could not locate ${label}`);
  return html.replace(pattern, replacement);
}

function replaceMeta(html, selector, value) {
  const escaped = escapeAttr(value);
  if (selector === 'description') {
    return replaceFirstRequired(
      html,
      /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="description" content="${escaped}">`,
      'meta description'
    );
  }
  const attr = selector.startsWith('og:') ? 'property' : 'name';
  const pattern = new RegExp(`<meta\\s+${attr}=["']${selector.replace(':', '\\:')}["']\\s+content=["'][^"']*["']\\s*\\/?>`, 'i');
  if (!pattern.test(html)) return html;
  return html.replace(pattern, `<meta ${attr}="${selector}" content="${escaped}">`);
}

function setPageMetadata(html, { title, description }) {
  let next = replaceFirstRequired(html, /<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`, 'title');
  next = replaceMeta(next, 'description', description);
  next = replaceMeta(next, 'og:title', title);
  next = replaceMeta(next, 'og:description', description);
  next = replaceMeta(next, 'twitter:title', title);
  next = replaceMeta(next, 'twitter:description', description);
  return next;
}

function upsertJsonLd(html, id, value) {
  const marker = `data-seo-growth-jsonld="${id}"`;
  const script = `<script type="application/ld+json" ${marker}>${JSON.stringify(value).replaceAll('<', '\\u003c')}</script>`;
  const existing = new RegExp(`<script type=["']application/ld\\+json["'] ${marker}>[\\s\\S]*?<\\/script>`, 'i');
  if (existing.test(html)) return html.replace(existing, script);
  return html.replace('</head>', `  ${script}\n</head>`);
}

function updateCatalogJsonLd(html, description) {
  return html.replace(/<script type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g, (full, attrs, body) => {
    try {
      const json = JSON.parse(body);
      const rfqEntity = json?.['@type'] === 'WebPage' && json.mainEntity?.['@type'] === 'Thing' ? json.mainEntity : null;
      if (json?.['@type'] !== 'Product' && !rfqEntity) return full;
      json.description = description;
      if (rfqEntity) rfqEntity.description = description;
      return `<script type="application/ld+json"${attrs}>${JSON.stringify(json).replaceAll('<', '\\u003c')}</script>`;
    } catch {
      return full;
    }
  });
}

function updateSeoRoute(productionPath, updates) {
  const route = seoMap.routes.find((item) => item.productionPath === productionPath);
  if (!route) throw new Error(`Missing SEO route for ${productionPath}`);
  const { lastModified, ...metadata } = updates;
  Object.assign(route, metadata);
  // A copy profile can be older than a SKU specification update.
  if (lastModified && (!route.lastModified || lastModified > route.lastModified)) {
    route.lastModified = lastModified;
  }
}

function itemListFor(category, name) {
  const products = catalog.products.filter((product) => product.category === category);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.title,
      url: `${origin}${product.productionPath}`
    }))
  };
}

function collectionPageFor(category, plan) {
  const itemList = itemListFor(category, plan.listName);
  delete itemList['@context'];
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${origin}${plan.productionPath}#collection`,
    url: `${origin}${plan.productionPath}`,
    name: plan.h1,
    description: plan.description,
    inLanguage: 'en',
    isPartOf: { '@id': `${origin}/#website` },
    mainEntity: itemList
  };
}

const categoryPlans = {
  'polymer-clay-slices': {
    previewFile: path.join(previewRoot, 'products', 'polymer-clay-slices', 'index.html'),
    productionPath: '/products/polymer-clay-slices-wholesale/',
    title: 'Polymer Clay Slices Wholesale & Bulk Sprinkles | HAIBUCRAFT',
    description: 'Buy polymer clay slices wholesale and bulk sprinkles for slime, shakers and DIY kits. Compare motifs, mix ratios and packing; request a SKU-based quote.',
    h1: 'Polymer Clay Slices Wholesale for Slime & DIY',
    intro: 'Source wholesale polymer clay slices and bulk polymer clay sprinkles for slime, nail art, shaker fillers and DIY kits. Compare candy, fruit and seasonal mixes by motif, size and pack unit. Send selected product codes, quantity and destination for a packing and MOQ quotation.',
    introLink: ['#bulk-sprinkles-by-use', 'See samples by use.'],
    listName: 'Wholesale Polymer Clay Slices and Sprinkles',
    hubExtraMarkup: "<p>Buyers building slime, shaker, tumbler or DIY-kit assortments can start with the <a href=\"/v2-preview/for-slime-brands/\">slime-brand sourcing route</a>, then use the <a href=\"/v2-preview/blog/polymer-clay-slice-buying-guide/\">polymer clay buying guide</a> to compare slice formats before requesting a mixed-SKU quotation. For a fruit theme, compare four real references in the <a href=\"/v2-preview/blog/strawberry-polymer-clay-slices-wholesale/\">strawberry slice buying guide</a>.</p>",
    hubHeading: "Wholesale polymer clay slices and sprinkles for repeatable craft programs.",
    hubId: "buyer-resources",
    hubCopy: "Use this page for polymer clay slices, polymer clay craft slices and bulk sprinkle mixes sold as a repeat-purchase material family. Compare motif, slice size, color mix, mix ratio and pack format before sampling. For slime-brand programs, shortlist several SKUs first, then confirm repeat-order consistency, packing requirements and destination in one sourcing brief; use the Slime Charms or Resin Charms hubs when the buying brief is for finished decorative charms instead.",
    lastModified: '2026-11-29',
    resources: [
      ['/v2-preview/blog/slime-add-ins-sample-test/', 'Slime Add-In Sample Testing Guide'],
      ["/v2-preview/products/polymer-clay-slices/polymer-clay-sprinkles-wholesale/", "Polymer Clay Sprinkles Wholesale"],
      ["/v2-preview/blog/polymer-clay-slice-buying-guide/", "Polymer Clay Slice Buying Guide"],
      ["/v2-preview/blog/keychain-bag-charm-components-sourcing-guide/", "Keychain & Bag Charm Component Sourcing"],
      ["/v2-preview/custom-solutions/", "Custom Mixes & Private Label"],
      ["/v2-preview/quality-control/", "Quality Checkpoints"]
    ],
    selection: [['Individual slices', 'Choose a motif and confirm diameter and thickness against a sample.'], ['Sprinkle mixes', 'Specify motif and color ratios, exclusions and whether each pack needs every design.'], ['Packing and quotation', 'Provide SKU, net weight or piece count, bags or jars, quantity and destination. MOQ and dispatch timing are confirmed per SKU.']],
    sampleMarkup: `<div class="section-head" style="margin-top:24px">
      <h3 id="bulk-sprinkles-by-use">Choose bulk polymer clay sprinkles by use</h3>
      <ul>
        <li><strong>Fruit-themed slime.</strong> Start with <a href="/v2-preview/products/polymer-clay-slices/yx053-dragon-fruit-polymer-clay-slices-for-bulk-craft-sourcing-yx053/">YX053 dragon fruit slices</a>, listed at 5 mm with a 500 g bag as the reference pack. Test how visible the fruit pattern is in your planned slime base.</li>
        <li><strong>Small botanical accents.</strong> Shortlist <a href="/v2-preview/products/polymer-clay-slices/yx329-green-leaf-polymer-clay-slices-for-bulk-craft-sourcing-yx329/">YX329 green leaf slices</a>, listed at 5 mm with a 500 g bag as the reference pack. Measure a sample for thickness and fit before using it in a shallow shaker or adding it to a kit.</li>
        <li><strong>Christmas craft kits.</strong> Sample <a href="/v2-preview/products/polymer-clay-slices/yx4109-wholesale-500-g-christmas-polymer-clay-slices-with-candy-cane-tree-gingerbread-designs/">YX4109 candy cane, tree and gingerbread mix</a>, with a 500 g reference pack. If each retail kit needs all three motifs, agree on the assortment and inner packing before a bulk order.</li>
        <li><strong>Heart-themed assortments.</strong> Compare <a href="/v2-preview/products/polymer-clay-slices/yx006-plain-heart-polymer-clay-slices-for-bulk-craft-sourcing-yx006/">YX006 heart slices</a>, listed at 6 mm with a 500 g reference bag. Check the selected color and quantity per kit against a sample.</li>
        <li><strong>Small Christmas accents.</strong> Review <a href="/v2-preview/products/polymer-clay-slices/yx273-red-christmas-hat-polymer-clay-slices-for-bulk-craft-selection-yx273/">YX273 Christmas hat slices</a>, listed at 4 × 6 mm with a 500 g reference bag. Confirm thickness and packing for your project.</li>
      </ul>
    </div>`,
  },
  'slime-charms': {
    previewFile: path.join(previewRoot, 'products', 'slime-charms', 'index.html'),
    productionPath: '/products/slime-charms-wholesale/',
    title: 'Wholesale Slime Charms in Bulk | HAIBUCRAFT',
    description: 'Wholesale slime charms for slime brands, DIY kits and retail assortments. Compare candy, fruit, ocean and seasonal designs; request packing, MOQ and quote.',
    h1: 'Wholesale Slime Charms in Bulk',
    intro: 'Source wholesale slime charms in bulk for slime brands, sensory-kit programs and retail assortments. Compare candy, fruit, ocean and seasonal charm mixes selected for slime use, then request current packing, MOQ and quotation details.',
    listName: 'Bulk Slime Charms Wholesale Catalog',
    hubHeading: 'Bulk slime charms for slime brands, sensory kits and retail assortments.',
    hubCopy: 'Use this page when the buying intent is decorative charms and add-ins for slime or sensory-kit programs. For flatback resin cabochons selected mainly for decoden, phone cases, hair accessories or other craft decoration, use the Resin Charms catalog instead.',
    hubExtraMarkup: '<p>For a SKU-specific packing example, <a href="/v2-preview/products/slime-charms/slm26529-wholesale-christmas-slime-filler-mix-with-polymer-clay-sprinkles-resin-gingerbread-charms/">review SLM26529 and its confirmed 5 g bag</a>. Compare <a href="/v2-preview/products/slime-charms/slm10093-mermaid-tail-and-candy-stars-mix/">SLM10093 mermaid mix</a>, <a href="/v2-preview/products/slime-charms/slm10094-pink-knife-and-candy-decor-charms/">SLM10094 Halloween mix</a>, <a href="/v2-preview/products/slime-charms/slm10012-sweet-berry-candy-charms/">SLM10012 strawberry mix</a> and <a href="/v2-preview/products/slime-charms/slm717-mini-snack-layout-charms/">SLM717 snack-themed mix</a>. Confirm components, sizes and packing separately for each SKU.</p>',
    lastModified: '2026-11-29',
    selectionHeading: 'Compare the contents of a bulk slime charm mix',
    selection: [
      ['Clay slices and focal charms', 'Check which components are included and whether they are packed together or separately. A product photograph does not establish the number of focal charms in each bag.'],
      ['Pack weight and piece count', 'Specify the required net weight of the slice mix and the focal-charm count separately. Different component sizes mean that a weight-based pack does not guarantee a fixed piece count.'],
      ['Assortment and reorders', 'Mark required motifs, color ratios and exclusions, and confirm whether every retail pack needs the same contents. Keep the approved sample and packing brief for repeat orders.'],
      ['Sample and quotation', 'Send the selected SKUs, intended slime base, quantities, packing format and destination. Review appearance and material compatibility on a sample before approving a bulk order.']
    ],
    resources: [
      ['/v2-preview/blog/slime-add-ins-sample-test/', 'Slime Add-In Sample Testing Guide'],
      ['/v2-preview/products/slime-charms/candy-charms-for-slime/', 'Candy Charms for Slime'],
      ['/v2-preview/products/slime-charms/halloween-slime-charms/', 'Halloween Slime Charms'],
      ['/v2-preview/products/slime-charms/christmas-slime-charms/', 'Christmas Slime Charms'],
      ['/v2-preview/products/polymer-clay-slices/', 'Polymer Clay Slices & Sprinkles'],
      ['/v2-preview/products/resin-charms/', 'Resin Flatbacks & Cabochons'],
      ['/v2-preview/custom-solutions/', 'Custom & Private Label'],
      ['/v2-preview/for-slime-brands/', 'For Slime Brands'],
      ['/v2-preview/quality-control/', 'Quality Checkpoints']
    ]
  },
  'resin-charms': {
    previewFile: path.join(previewRoot, 'products', 'resin-charms', 'index.html'),
    productionPath: '/products/resin-charms-for-slime/',
    title: 'Resin Charms Wholesale & Bulk Flatbacks | HAIBUCRAFT',
    description: 'Source resin charms in bulk and wholesale flatback cabochons for decoden and DIY kits. Compare backing, size and assortments; request a SKU-based quote.',
    h1: 'Resin Charms Wholesale & Bulk Flatbacks',
    intro: 'Source resin charms wholesale and bulk flatback cabochons for decoden, phone-case, hair-accessory and DIY programs. Shortlist resin charms in bulk by backing style, finish and product code. Include pack quantities, destination and intended use to confirm suitability and MOQ.',
    listName: 'Bulk Resin Charms Wholesale Catalog',
    hubHeading: "Bulk resin flatbacks and cabochons for decoden and craft decoration.",
    hubCopy: "Use this page when the buying intent is resin flatbacks, cabochons and decorative miniatures selected by backing style, finish and size for decoden, phone cases, hair accessories and DIY embellishment. For slime-specific charm assortments, use the Slime Charms hub instead.",
    hubExtraMarkup: '<p>Start a shortlist with <a href="/v2-preview/products/resin-charms/rw22372-frosted-cookie-resin-charms/">RW22372 cookie flatbacks</a>, <a href="/v2-preview/products/resin-charms/rw4252-bright-jelly-bean-charms-mix/">RW4252 jelly beans</a>, <a href="/v2-preview/products/resin-charms/rw003223-iridescent-ocean-animal-charms/">RW003223 ocean animals</a>, <a href="/v2-preview/products/resin-charms/rw26800-wholesale-mini-christmas-gingerbread-resin-figures-for-slime-crafts-holiday-decorations/">RW26800 gingerbread figures</a> and <a href="/v2-preview/products/resin-charms/rw26801-mini-fried-egg-resin-cabochons/">RW26801 fried eggs</a>. Check the reverse, dimensions and intended attachment on each selected sample before confirming a mixed-SKU order.</p>',
    lastModified: '2026-11-16',
    resources: [
      ["/v2-preview/blog/resin-charms-wholesale-buying-guide/", "Resin Charms Buying Guide"],
      ["/v2-preview/blog/resin-charms-wholesale-buying-guide/#flatback-shortlist", "Compare flatbacks for a mixed order"],
      ["/v2-preview/blog/wholesale-resin-charms-for-phone-cases/", "Phone Case Resin Charm Sourcing and Samples"],
      ["/v2-preview/blog/keychain-bag-charm-components-sourcing-guide/", "Keychain & Bag Charm Component Sourcing"],
      ["/v2-preview/for-slime-brands/", "Slime Brand Sourcing Route"],
      ["/v2-preview/products/slime-charms/", "Slime Charms for Slime Brands"],
      ["/v2-preview/products/polymer-clay-slices/", "Polymer Clay Slices & Sprinkles"],
      ["/v2-preview/certificates/", "Product Documents & Scope"],
      ["/v2-preview/quality-control/", "Quality Checkpoints"],
      ["/v2-preview/custom-solutions/", "Custom & Private Label"]
    ],
    selection: [['Flatback cabochons', 'Request a rear-view image and confirm the bonding surface and dimensions for your application.'], ['Dimensional miniatures or hanging charms', 'Confirm shape, weight and any hole or loop placement against the selected SKU; do not assume every charm has a flat back.'], ['Bulk assortments', 'Specify quantities by SKU, piece count per pack, mix ratios and destination. Confirm MOQ, dispatch timing and sample requirements in the quotation.']],
  },
  'sequins-glitter-confetti': {
    previewFile: path.join(previewRoot, 'products', 'sequins-glitter-confetti', 'index.html'),
    productionPath: '/products/sequins-glitter-confetti/',
    title: 'Wholesale Sequins & Glitter Confetti for Crafts | HAIBUCRAFT',
    description: 'Source bulk shaped sequins, glitter confetti and paillettes for slime, shakers, resin crafts and DIY kits. Mixed-SKU, packaging and custom options by quote.',
    h1: 'Wholesale Sequins, Glitter & Craft Confetti',
    intro: 'Source shaped sequins, holographic paillettes, glitter mixes and craft confetti in bulk for slime, shakers, nail art, resin crafts, DIY kits and private-label assortments.',
    listName: 'Sequins and Glitter Confetti Wholesale Catalog',
    hubHeading: "Choose sequins, glitter and confetti by application and packing brief.",
    hubId: 'buyer-resources',
    buyingNavigation: true,
    hubCopy: "Use the category catalog as the buying hub, then narrow the assortment by finished use, shape and size, visual finish, mix composition and pack format before sending a mixed-SKU or custom inquiry.",
    selectionHeading: "What to confirm before a bulk quotation",
    selection: [["Application and scale", "State whether the material is for slime, shakers, craft kits, party decoration or another use so the selected size and shape can be reviewed in context."], ["Finish and assortment", "List the product codes and the finish or color direction you want. For mixed packs, specify preferred ratios, exclusions and whether every pack should contain the same assortment."], ["Packing brief", "Send the required unit, quantity, packaging format and destination together. Confirm the final SKU scope and commercial terms in the quotation rather than assuming one category-wide rule."]],
    lastModified: '2026-09-22',
    resources: [
      ["/v2-preview/for-slime-brands/", "Slime Brand Sourcing Route"],
      ["/v2-preview/products/polymer-clay-slices/", "Polymer Clay Slices & Sprinkles"],
      ["/v2-preview/custom-solutions/", "Custom & Private Label"],
      ["/v2-preview/quality-control/", "Quality Checkpoints"],
      ["/v2-preview/blog/packaging-quality-checkpoints/", "Packaging Guide"]
    ]
  }
};

for (const [category, plan] of Object.entries(categoryPlans)) {
  let html = await readFile(plan.previewFile, 'utf8');
  html = setPageMetadata(html, plan);
  if (!html.includes('/v2-preview/assets/product-detail.css')) {
    html = replaceFirstRequired(
      html,
      /<\/head>/i,
      '  <link rel="stylesheet" href="/v2-preview/assets/product-detail.css">\n</head>',
      `${category} related-product stylesheet`
    );
  }
  html = replaceFirstRequired(html, /<h1>[^<]*<\/h1>/i, `<h1>${escapeHtml(plan.h1)}</h1>`, `${category} H1`);
  const introLink = plan.introLink
    ? ` <a href="${escapeAttr(plan.introLink[0])}">${escapeHtml(plan.introLink[1])}</a>`
    : '';
  html = replaceFirstRequired(
    html,
    /(<h1>[^<]*<\/h1>\s*)<p>[\s\S]*?<\/p>/i,
    `$1<p>${escapeHtml(plan.intro)}${introLink}</p>`,
    `${category} intro`
  );
  html = upsertJsonLd(html, `${category}-item-list`, itemListFor(category, plan.listName));
  html = upsertJsonLd(html, `${category}-collection-page`, collectionPageFor(category, plan));
  if (plan.buyingNavigation) {
    const navigation = '<nav class="section-anchor-nav" aria-label="Sequins and confetti buying resources"><a href="#product-grid">Products</a><a href="#buyer-resources">Buying Notes</a><a href="/v2-preview/custom-solutions/#services">Custom Options</a><a href="/v2-preview/custom-solutions/#faq">Custom FAQ</a></nav>';
    html = replaceFirstRequired(html, /<nav class="section-anchor-nav"[^>]*>[\s\S]*?<\/nav>/, navigation, `${category} buying navigation`);
  }

  const products = catalog.products.filter((product) => product.category === category).slice(0, 4);
  const resourceLinks = plan.resources
    .map(([href, label]) => `<a class="btn btn-light" href="${href}">${escapeHtml(label)}</a>`)
    .join('');
  const productLinks = products
    .map((product) => `<a class="product-related-card" href="${product.previewPath}"><img src="${escapeAttr(product.image)}" width="800" height="800" loading="lazy" decoding="async" alt="${escapeAttr(`${product.title}, product code ${product.sku}`)}"><div><span>${escapeHtml(product.sku)}</span><h3>${escapeHtml(product.title)}</h3></div></a>`)
    .join('');
  const selection = plan.selection ? `<div class="section-head" style="margin-top:24px"><h3>${escapeHtml(plan.selectionHeading || 'How to choose and request a bulk quotation')}</h3><dl>${plan.selection.map(([label, copy]) => `<dt><strong>${escapeHtml(label)}</strong></dt><dd>${escapeHtml(copy)}</dd>`).join('')}</dl></div>` : '';
  const block = `<section class="section" data-seo-growth="${category}-hub"><div class="container"><div class="section-head"><span class="eyebrow">Buyer resources &amp; internal links</span><h2${plan.hubId ? ` id="${escapeAttr(plan.hubId)}"` : ''}>${escapeHtml(plan.hubHeading || 'Compare products, sourcing guidance and project requirements.')}</h2><p>${escapeHtml(plan.hubCopy || 'Use the category catalog as the main buying hub, then review related products and sourcing resources before sending a mixed-SKU or custom inquiry.')}</p>${plan.hubExtraMarkup || ''}</div>${plan.sampleMarkup || ''}${selection}<div class="actions">${resourceLinks}</div><div class="product-related-grid" style="margin-top:24px">${productLinks}</div></div></section>`;
  const existingHub = new RegExp(`<section class="section" data-seo-growth="${category}-hub">[\\s\\S]*?<\\/section>`, 'i');
  if (existingHub.test(html)) html = html.replace(existingHub, block);
  else if (/<section class="section" id="specifications">/i.test(html)) {
    html = html.replace(/<section class="section" id="specifications">/i, `${block}<section class="section" id="specifications">`);
  } else {
    html = replaceFirstRequired(html, /<\/main>/i, `${block}</main>`, `${category} internal-link insertion`);
  }

  await writeFile(plan.previewFile, html, 'utf8');
  updateSeoRoute(plan.productionPath, { title: plan.title, description: plan.description, lastModified: plan.lastModified || '2026-09-06' });
}

const polymerProfiles = {
  YX048: {
    lastModified: '2026-10-14',
    title: 'Pink Strawberry Polymer Clay Slices Wholesale YX048 | HAIBUCRAFT',
    description: 'Source YX048 pink strawberry polymer clay slices for nail art, slime and DIY crafts. Ask about bulk packing and mixed-SKU wholesale orders.',
    heading: 'Pink strawberry slices for fruit-themed craft assortments.',
    copy: 'YX048 features pink strawberry-shaped polymer clay slices for buyers building fruit-themed nail-art, slime and DIY assortments. Reference this product code when requesting bulk packing or a mixed-SKU quotation.',
    applications: ['Pink strawberry and fruit-theme slime assortments', 'Shaker filler and DIY kit programs', 'Mixed-SKU wholesale bundles']
  },
  YX043: {
    title: 'Candy Polymer Clay Slices Wholesale – YX043 | HAIBUCRAFT',
    lastModified: '2026-09-22',
    description: 'Source YX043 colorful candy polymer clay slices wholesale for slime, nail art, shakers and DIY kits. Ask about bulk packing, mixed SKUs and custom packaging.',
    h1: 'YX043 Colorful Candy Polymer Clay Slices',
    intro: 'Wholesale candy-style polymer clay slices for slime, nail art, shakers, resin crafts and DIY kits. Reference YX043 for mixed-SKU or custom packing review.',
    heading: 'Colorful round slices for bright, repeatable assortment themes.',
    copy: 'YX043 uses a colorful round-slice direction that works as a general-purpose accent across slime, nail-art and shaker programs. Buyers can reference this code when they need a bright mixed-color component without tying the assortment to one seasonal event.',
    applications: ['Bright slime and craft mixes', 'Nail-art and shaker filler assortments', 'Year-round mixed-color programs']
  },
  YX577: {
    title: 'Colorful Polymer Clay Sprinkle Mix Wholesale YX577 | HAIBUCRAFT',
    description: 'Source YX577 colorful polymer clay sprinkle and scatter mix for slime, shaker fillers and DIY kits. Confirm mix ratio, packing and custom color direction by quotation.',
    heading: 'Scatter-style polymer clay sprinkles for colorful craft mixes.',
    copy: 'YX577 is positioned as a colorful scatter mix for buyers who want a varied decorative look rather than a single repeated motif. It is a useful reference for slime and DIY-kit assortments where color distribution and mix ratio need to be agreed before production.',
    applications: ['Color-led slime sprinkle mixes', 'DIY kit and shaker filler programs', 'Custom mix-ratio review']
  },
  YX3531: {
    title: 'Fantasy Candy Polymer Clay Slices Wholesale YX3531 | HAIBUCRAFT',
    description: 'Source YX3531 fantasy candy polymer clay slices with accent details for premium-looking slime and DIY assortments. Confirm composition, size and packing by quote.',
    heading: 'Fantasy candy slices for higher-detail decorative assortments.',
    copy: 'YX3531 has a fantasy candy direction with accent details that gives buyers a more decorative visual option than a basic single-shape slice. It can be shortlisted for coordinated craft kits where the approved sample, finish and mix balance matter to the final presentation.',
    applications: ['Fantasy-theme slime assortments', 'Decorative DIY and shaker kits', 'Sample-led premium mix review']
  },
  YX3400: {
    title: 'Gothic Halloween Polymer Clay Slices Wholesale YX3400 | HAIBUCRAFT',
    description: 'Source YX3400 gothic Halloween polymer clay slices for seasonal slime, craft kits and shaker fillers. Confirm assortment ratio, packaging and schedule by quotation.',
    heading: 'Gothic seasonal slices for Halloween craft programs.',
    copy: 'YX3400 is a darker Halloween-oriented polymer clay mix for buyers planning seasonal slime, shaker or DIY assortments. Because seasonal programs are date-sensitive, the exact quantity, assortment ratio, packaging and production schedule should be confirmed together at quotation stage.',
    applications: ['Halloween slime assortments', 'Seasonal DIY and shaker kits', 'Retail-ready mixed seasonal programs']
  },
  YX097: {
    title: 'Rainbow Polymer Clay Sprinkle Mix Wholesale YX097 | HAIBUCRAFT',
    description: 'Source YX097 rainbow polymer clay sprinkle and crumble mix for slime, shaker fillers and DIY assortments, with color balance and packing confirmed by quotation.',
    heading: 'Rainbow crumble-style slices for multicolor assortment programs.',
    copy: 'YX097 offers a rainbow crumble visual direction for buyers who need a multicolor filler across slime and craft applications. It is best reviewed with the target color balance and packing format so the delivered mix matches the intended assortment presentation.',
    applications: ['Rainbow slime and sprinkle mixes', 'Shaker filler and craft kits', 'Color-balance controlled assortments']
  },
  YX038: {
    title: 'Halloween Polymer Clay Slice Mix Wholesale YX038 | HAIBUCRAFT',
    description: 'Source YX038 Halloween polymer clay slices for seasonal slime, shaker and DIY kits. Confirm product mix, packaging, timing and destination requirements by quote.',
    heading: 'Halloween theme slices for seasonal wholesale planning.',
    copy: 'YX038 is a Halloween-focused slice mix designed for buyers assembling seasonal slime, shaker and DIY-kit programs. It should be planned early enough to confirm the product mix, packing format and delivery window before the selling season.',
    applications: ['Halloween slime add-ins', 'Seasonal shaker and DIY kits', 'Mixed-SKU Halloween programs']
  },
  YX778: {
    title: 'Strawberry Polymer Clay Slices Wholesale YX778 | HAIBUCRAFT',
    description: 'Source YX778 strawberry and candy-heart polymer clay slices for fruit-theme slime, shaker and DIY programs, with packing and mix requirements confirmed by quote.',
    heading: 'Strawberry and heart slices for fruit-and-sweet assortments.',
    copy: 'YX778 combines strawberry and candy-heart cues for buyers building fruit, dessert or pink-theme craft assortments. It can be grouped with other sweet or fruit product codes when a wholesale program needs several related designs under one purchasing brief.',
    applications: ['Fruit-theme slime mixes', 'Pink dessert and DIY assortments', 'Related-SKU wholesale bundles']
  }
};

for (const [sku, profile] of Object.entries(polymerProfiles)) {
  const product = catalog.products.find((item) => item.sku === sku && item.category === 'polymer-clay-slices');
  if (!product) throw new Error(`Missing polymer clay catalog product ${sku}`);
  const file = path.join(previewRoot, product.previewPath.slice('/v2-preview/'.length), 'index.html');
  let html = await readFile(file, 'utf8');
  html = setPageMetadata(html, profile);
  html = updateCatalogJsonLd(html, profile.description);
  if (profile.h1) {
    html = replaceFirstRequired(html, /<h1>[^<]*<\/h1>/i, `<h1>${escapeHtml(profile.h1)}</h1>`, `${sku} H1`);
  }
  if (profile.intro) {
    html = replaceFirstRequired(
      html,
      /(<h1>[^<]*<\/h1>\s*)<p>[\s\S]*?<\/p>/i,
      `$1<p>${escapeHtml(profile.intro)}</p>`,
      `${sku} intro`
    );
  }
  if (!html.includes('data-seo-growth="polymer-detail"')) {
    const applicationList = profile.applications.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
    const block = `<section class="section" data-seo-growth="polymer-detail"><div class="container split"><div><span class="eyebrow">Wholesale polymer clay slices &amp; sprinkles</span><h2>${escapeHtml(profile.heading)}</h2><p>${escapeHtml(profile.copy)}</p></div><div class="card"><h3>Buyer-fit reference</h3><ul class="checklist">${applicationList}</ul><p>Exact dimensions, composition, MOQ, mix ratio, packing and lead time are confirmed against the approved sample and quotation.</p></div></div></section>`;
    html = replaceFirstRequired(html, /<section class="section alt">/i, `${block}<section class="section alt">`, `${sku} unique product context`);
  }
  await writeFile(file, html, 'utf8');
  updateSeoRoute(product.productionPath, { title: profile.title, description: profile.description, ...(profile.lastModified ? { lastModified: profile.lastModified } : {}) });
}

const collections = [
  {
    key: 'halloween',
    slug: 'halloween-slime-charms',
    title: 'Halloween Slime Charms Wholesale | Bulk Seasonal Mixes | HAIBUCRAFT',
    description: 'Browse real Halloween slime charm SKUs for wholesale seasonal assortments, mixed packs, DIY kits and private-label sourcing. Confirm packing and timing by quotation.',
    h1: 'Halloween Slime Charms Wholesale',
    intro: 'Plan bulk Halloween slime charm assortments using real HAIBUCRAFT catalog SKUs, with mixed-SKU packing, private-label options and delivery requirements reviewed before order confirmation.',
    skus: ['SLM10002', 'SLM10004', 'SLM10010', 'SLM10011', 'SLM10014', 'SLM10021'],
    buyerFit: 'For seasonal slime drops, party kits and retail-ready DIY assortments, these six slime-only codes cover ghost, skeleton, candy-corn, pumpkin, cat and spider directions.',
    mixRatio: 'Define the target share of focal charms and filler slices by selling unit. If a bag must contain each motif, state the minimum count per design rather than relying on an informal theme name.',
    sampling: 'Approve a physical or photo sample for color, finish, size and motif balance before packaging artwork is released. Record any approved substitute in the SKU brief.',
    reversePlan: 'Work backward from the Halloween launch or warehouse arrival date and reserve time for quote, sample, artwork, production, inspection, packing and transport.'
  },
  {
    key: 'christmas',
    slug: 'christmas-slime-charms',
    title: 'Christmas Slime Charms Wholesale | Bulk Holiday Mixes | HAIBUCRAFT',
    description: 'Browse real Christmas slime charm SKUs and mini holiday add-ons for gift bags, DIY kits and private-label programs. Confirm packing, MOQ and timing by quotation.',
    h1: 'Christmas Slime Charms Wholesale',
    intro: 'Build bulk Christmas slime charm programs from real catalog SKUs, combining Santa, tree, snowflake, peppermint and snowman themes with mixed-SKU and private-label sourcing support.',
    skus: ['SLM10003', 'SLM10009', 'SLM10013', 'SLM10015', 'SLM10017', 'SLM10129', 'SLM26529'],
    buyerFit: 'For slime brands and DIY-kit buyers, the seven-code slime shortlist covers classic Santa, tree, snowflake, peppermint, snowman and gingerbread directions, with YX4109 shown separately as a related Christmas polymer clay option.',
    mixRatio: 'Start with a written ratio by SKU or motif family (for example, focal charms versus small filler pieces). Confirm the final count or weight per selling unit against the approved sample.',
    sampling: 'Request a representative sample of the selected codes before artwork and packing are approved. Note substitutions, color tolerance and whether every design must appear in each bag.',
    reversePlan: 'Work backward from the required arrival date: quotation and sample review, artwork approval, production, inspection, packing and transport each need an agreed decision window.'
  },
];

function collectionCard(product, collection) {
  const quoteParams = new URLSearchParams({
    source: 'seasonal-collection',
    category: 'slime-charms',
    product_code: product.sku,
    product: product.title,
    image: product.image,
    landing_page: `/v2-preview/products/slime-charms/${collection.slug}/`,
    source_page: `/v2-preview/products/slime-charms/${collection.slug}/`,
    product_page: product.previewPath,
    collection: collection.key
  });
  return `<article class="product-card-v2" data-product-card><div class="seasonal-product-media"><img src="${escapeAttr(product.image)}" width="1000" height="1000" loading="lazy" decoding="async" alt="${escapeAttr(`${product.title}, product code ${product.sku}`)}"></div><div class="product-card-body"><div class="product-card-top"><span class="sku-badge">${escapeHtml(product.sku)}</span><span class="product-type">${escapeHtml(product.type)}</span></div><h3>${escapeHtml(product.title)}</h3><div class="product-card-actions"><a class="btn btn-light product-detail-link" href="${product.previewPath}">View Details</a><a class="btn btn-primary get-quote" href="/v2-preview/quote/?${quoteParams.toString().replaceAll('&', '&amp;')}">Get Quote</a></div></div></article>`;
}

const seasonalCollectionStyles = `
    [data-page="slime-charms-seasonal"] .product-grid-v2 {
      align-items: stretch;
    }
    [data-page="slime-charms-seasonal"] .product-card-v2 {
      height: 100%;
    }
    [data-page="slime-charms-seasonal"] .seasonal-product-media {
      width: 100%;
      aspect-ratio: 1 / 1;
      overflow: hidden;
      border-bottom: 1px solid #eceef4;
      background: #f6f7fa;
    }
    [data-page="slime-charms-seasonal"] .seasonal-product-media img {
      display: block;
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      object-fit: cover;
      object-position: center;
    }
    [data-page="slime-charms-seasonal"] .product-card-actions {
      margin-top: auto;
    }
    [data-page="slime-charms-seasonal"] .seasonal-quote-card {
      display: grid;
      gap: 14px;
      align-content: start;
    }
    [data-page="slime-charms-seasonal"] .seasonal-quote-card h3,
    [data-page="slime-charms-seasonal"] .seasonal-quote-card p {
      margin: 0;
    }
    [data-page="slime-charms-seasonal"] .seasonal-quote-card .checklist {
      margin: 0;
    }

    [data-page="slime-charms-seasonal"] .procurement-guide .section-head {
      max-width: 820px;
    }
    [data-page="slime-charms-seasonal"] .procurement-guide .section-head p {
      max-width: 760px;
    }
    [data-page="slime-charms-seasonal"] .procurement-table-wrap {
      overflow-x: auto;
      margin-top: 24px;
      border: 1px solid #dce2ea;
      border-radius: 20px;
      background: #fff;
      box-shadow: 0 14px 38px rgba(22, 47, 75, .08);
    }
    [data-page="slime-charms-seasonal"] .procurement-table {
      width: 100%;
      min-width: 980px;
      border-collapse: collapse;
    }
    [data-page="slime-charms-seasonal"] .procurement-table th,
    [data-page="slime-charms-seasonal"] .procurement-table td {
      padding: 15px 16px;
      border-bottom: 1px solid #e8edf3;
      text-align: left;
      vertical-align: top;
    }
    [data-page="slime-charms-seasonal"] .procurement-table th {
      background: #173f67;
      color: #fff;
      font-size: .83rem;
      letter-spacing: .02em;
    }
    [data-page="slime-charms-seasonal"] .procurement-table tbody tr:nth-child(even) {
      background: #f7f9fc;
    }
    [data-page="slime-charms-seasonal"] .procurement-table tbody tr:last-child td {
      border-bottom: 0;
    }
    [data-page="slime-charms-seasonal"] .procurement-product-link {
      color: #173f67;
      font-weight: 750;
      text-decoration: none;
    }
    [data-page="slime-charms-seasonal"] .procurement-product-link:hover,
    [data-page="slime-charms-seasonal"] .procurement-product-link:focus-visible {
      text-decoration: underline;
    }
    [data-page="slime-charms-seasonal"] .procurement-sku {
      display: block;
      margin-bottom: 4px;
      color: #677386;
      font-size: .78rem;
      font-weight: 750;
      letter-spacing: .04em;
    }
    [data-page="slime-charms-seasonal"] .availability-badge {
      display: inline-flex;
      padding: 6px 10px;
      border-radius: 999px;
      background: #e8f6ef;
      color: #17633f;
      font-size: .78rem;
      font-weight: 750;
      white-space: nowrap;
    }
    [data-page="slime-charms-seasonal"] .procurement-note {
      margin: 16px 0 0;
      color: #5e6878;
      font-size: .9rem;
      line-height: 1.65;
    }
    [data-page="slime-charms-seasonal"] .procurement-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      margin-top: 22px;
    }
    @media (max-width: 760px) {
      [data-page="slime-charms-seasonal"] .procurement-table-wrap {
        overflow: visible;
        border: 0;
        border-radius: 0;
        background: transparent;
        box-shadow: none;
      }
      [data-page="slime-charms-seasonal"] .procurement-table {
        min-width: 0;
      }
      [data-page="slime-charms-seasonal"] .procurement-table thead {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
      [data-page="slime-charms-seasonal"] .procurement-table,
      [data-page="slime-charms-seasonal"] .procurement-table tbody,
      [data-page="slime-charms-seasonal"] .procurement-table tr,
      [data-page="slime-charms-seasonal"] .procurement-table td {
        display: block;
        width: 100%;
      }
      [data-page="slime-charms-seasonal"] .procurement-table tr {
        margin-bottom: 16px;
        overflow: hidden;
        border: 1px solid #dce2ea;
        border-radius: 16px;
        background: #fff;
        box-shadow: 0 10px 26px rgba(22, 47, 75, .07);
      }
      [data-page="slime-charms-seasonal"] .procurement-table tbody tr:nth-child(even) {
        background: #fff;
      }
      [data-page="slime-charms-seasonal"] .procurement-table td {
        display: grid;
        grid-template-columns: minmax(110px, 38%) 1fr;
        gap: 12px;
        padding: 12px 14px;
      }
      [data-page="slime-charms-seasonal"] .procurement-table td::before {
        content: attr(data-label);
        color: #4b586b;
        font-size: .78rem;
        font-weight: 750;
      }
      [data-page="slime-charms-seasonal"] .procurement-table td:first-child {
        display: block;
        padding: 16px 14px;
        background: #f1f5fa;
      }
      [data-page="slime-charms-seasonal"] .procurement-table td:first-child::before {
        display: none;
      }
      [data-page="slime-charms-seasonal"] .procurement-table tr:last-child td {
        border-bottom: 1px solid #e8edf3;
      }
      [data-page="slime-charms-seasonal"] .procurement-table tr:last-child td:last-child {
        border-bottom: 0;
      }
    }

`;
let christmasMiniHolidayAddonsMarkup = "<section class=\"section alt mini-holiday-addons\" aria-labelledby=\"mini-holiday-addons-heading\"><div class=\"container\"><div class=\"section-head\"><span class=\"eyebrow\">Expanded holiday applications</span><h2 id=\"mini-holiday-addons-heading\">Mini Holiday Add-ons for Gift Bags &amp; DIY Kits</h2><p>Use these real catalog SKUs as small decorative components for gift-bag embellishments, holiday DIY kits, stocking-stuffer craft packs and private-label seasonal assortments. These are procurement use cases, not claims of marketplace acceptance or real-time stock.</p></div><div class=\"card-grid\"><article class=\"card\"><span class=\"procurement-sku\">SLM10003</span><h3><a class=\"procurement-product-link\" href=\"/v2-preview/products/slime-charms/slm10003-christmas-santa-tree-slime-charm-mix/\">Christmas Santa &amp; Tree Slime Charm Mix</a></h3><p><strong>Potential use cases:</strong> Gift bag embellishment · Holiday DIY kit filler</p><p><strong>Reference packing unit:</strong> 100 pcs/bag</p></article><article class=\"card\"><span class=\"procurement-sku\">SLM10009</span><h3><a class=\"procurement-product-link\" href=\"/v2-preview/products/slime-charms/slm10009-christmas-snowflake-santa-slime-charm-mix/\">Christmas Snowflake &amp; Santa Slime Charm Mix</a></h3><p><strong>Potential use cases:</strong> Stocking-stuffer craft component · Gift-set add-on</p><p><strong>Reference packing unit:</strong> 100 pcs/bag</p></article><article class=\"card\"><span class=\"procurement-sku\">SLM10013</span><h3><a class=\"procurement-product-link\" href=\"/v2-preview/products/slime-charms/slm10013-christmas-santa-candy-slime-charm-mix/\">Christmas Santa &amp; Candy Slime Charm Mix</a></h3><p><strong>Potential use cases:</strong> Holiday DIY kit filler · Private-label seasonal assortment</p><p><strong>Reference packing unit:</strong> 100 pcs/bag</p></article><article class=\"card\"><span class=\"procurement-sku\">SLM10015</span><h3><a class=\"procurement-product-link\" href=\"/v2-preview/products/slime-charms/slm10015-christmas-peppermint-snowman-slime-charm-mix/\">Christmas Peppermint &amp; Snowman Slime Charm Mix</a></h3><p><strong>Potential use cases:</strong> Gift bag embellishment · Holiday DIY kit filler</p><p><strong>Reference packing unit:</strong> 100 pcs/bag</p></article><article class=\"card\"><span class=\"procurement-sku\">SLM10017</span><h3><a class=\"procurement-product-link\" href=\"/v2-preview/products/slime-charms/slm10017-christmas-tree-snowman-slime-charm-mix/\">Christmas Tree &amp; Snowman Slime Charm Mix</a></h3><p><strong>Potential use cases:</strong> Stocking-stuffer craft component · Gift-set add-on</p><p><strong>Reference packing unit:</strong> 100 pcs/bag</p></article><article class=\"card\"><span class=\"procurement-sku\">SLM10129</span><h3><a class=\"procurement-product-link\" href=\"/v2-preview/products/slime-charms/slm10129-gingerbread-holiday-charm-feast/\">Gingerbread Holiday Charm Feast</a></h3><p><strong>Potential use cases:</strong> Holiday DIY kit filler · Private-label seasonal assortment</p><p><strong>Reference packing unit:</strong> 100 pcs/bag</p></article><article class=\"card\"><span class=\"procurement-sku\">SLM26529</span><h3><a class=\"procurement-product-link\" href=\"/v2-preview/products/slime-charms/slm26529-wholesale-christmas-slime-filler-mix-with-polymer-clay-sprinkles-resin-gingerbread-charms/\">Christmas Gingerbread Slime Filler Mix</a></h3><p><strong>Potential use cases:</strong> Gift bag embellishment · Holiday DIY kit filler</p><p><strong>Reference packing unit:</strong> 100 pcs/bag</p></article><article class=\"card\"><span class=\"procurement-sku\">YX4109</span><h3><a class=\"procurement-product-link\" href=\"/v2-preview/products/polymer-clay-slices/yx4109-wholesale-500-g-christmas-polymer-clay-slices-with-candy-cane-tree-gingerbread-designs/\">500 g Christmas Polymer Clay Slices</a></h3><p><strong>Potential use cases:</strong> Stocking-stuffer craft component · Gift-set add-on</p><p><strong>Reference packing unit:</strong> 500 g/bag</p></article></div><div class=\"split\" style=\"margin-top:24px\"><div class=\"card\"><h3>Terms to confirm per SKU</h3><ul class=\"checklist\"><li>MOQ: To be discussed based on SKU and packaging</li><li>Sample time: 3–7 days</li><li>Lead time: To be confirmed after quantity and packaging review</li><li>Current availability: Confirm by quotation</li></ul></div><div class=\"card\"><h3>Include these buyer requirements</h3><ul class=\"checklist\"><li>Target market / marketplace</li><li>Expected arrival or inbound date</li><li>Packaging unit, label and barcode requirements</li><li>Private-label or logo requirements</li></ul><div class=\"actions\"><a class=\"btn btn-primary\" href=\"/v2-preview/quote/?source=mini-holiday-addons&category=slime-charms&product_code=SLM10003%2C%20SLM10009%2C%20SLM10013%2C%20SLM10015%2C%20SLM10017%2C%20SLM10129%2C%20SLM26529%2C%20YX4109&product=Mini%20Holiday%20Add-ons%20for%20Gift%20Bags%20%26%20DIY%20Kits&landing_page=%2Fv2-preview%2Fproducts%2Fslime-charms%2Fchristmas-slime-charms%2F&source_page=%2Fv2-preview%2Fproducts%2Fslime-charms%2Fchristmas-slime-charms%2F&collection=christmas\">Request a Holiday Add-on Quote</a><a class=\"btn btn-light\" href=\"/v2-preview/blog/amazon-fba-craft-supplies-sourcing-checklist/\">Amazon Seller Sourcing Checklist</a></div></div></div></div></section>";
const christmasMiniHolidayItemListScript = "<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"ItemList\",\"name\":\"Mini Holiday Add-ons for Gift Bags & DIY Kits\",\"numberOfItems\":8,\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"SLM10003 — Christmas Santa & Tree Slime Charm Mix\",\"url\":\"https://www.haibucrafts.com/products/slime-charms-wholesale/slm10003-christmas-santa-tree-slime-charm-mix/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"SLM10009 — Christmas Snowflake & Santa Slime Charm Mix\",\"url\":\"https://www.haibucrafts.com/products/slime-charms-wholesale/slm10009-christmas-snowflake-santa-slime-charm-mix/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"SLM10013 — Christmas Santa & Candy Slime Charm Mix\",\"url\":\"https://www.haibucrafts.com/products/slime-charms-wholesale/slm10013-christmas-santa-candy-slime-charm-mix/\"},{\"@type\":\"ListItem\",\"position\":4,\"name\":\"SLM10015 — Christmas Peppermint & Snowman Slime Charm Mix\",\"url\":\"https://www.haibucrafts.com/products/slime-charms-wholesale/slm10015-christmas-peppermint-snowman-slime-charm-mix/\"},{\"@type\":\"ListItem\",\"position\":5,\"name\":\"SLM10017 — Christmas Tree & Snowman Slime Charm Mix\",\"url\":\"https://www.haibucrafts.com/products/slime-charms-wholesale/slm10017-christmas-tree-snowman-slime-charm-mix/\"},{\"@type\":\"ListItem\",\"position\":6,\"name\":\"SLM10129 — Gingerbread Holiday Charm Feast\",\"url\":\"https://www.haibucrafts.com/products/slime-charms-wholesale/slm10129-gingerbread-holiday-charm-feast/\"},{\"@type\":\"ListItem\",\"position\":7,\"name\":\"SLM26529 — Christmas Gingerbread Slime Filler Mix\",\"url\":\"https://www.haibucrafts.com/products/slime-charms-wholesale/slm26529-wholesale-christmas-slime-filler-mix-with-polymer-clay-sprinkles-resin-gingerbread-charms/\"},{\"@type\":\"ListItem\",\"position\":8,\"name\":\"YX4109 — 500 g Christmas Polymer Clay Slices\",\"url\":\"https://www.haibucrafts.com/products/polymer-clay-slices-wholesale/yx4109-wholesale-500-g-christmas-polymer-clay-slices-with-candy-cane-tree-gingerbread-designs/\"}]}</script>";


const confirmedPurchasing = new Map(JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-purchasing-20261002.json'), 'utf8')).products.map((item) => [item.sku, item]));
christmasMiniHolidayAddonsMarkup = christmasMiniHolidayAddonsMarkup.replace(/<article class="card">[\s\S]*?<\/article>/g, (card) => {
  const sku = card.match(/<span class="procurement-sku">([^<]+)<\/span>/)?.[1];
  const confirmed = confirmedPurchasing.get(sku);
  return confirmed ? card.replace(/(<strong>Reference packing unit:<\/strong>)[^<]+/, `$1 ${confirmed.packWeightsGrams.length ? `${confirmed.packWeightsGrams.join(' / ')} g/bag` : 'Confirm by quotation'}`) : card;
});

function procurementRow(product, collection) {
  const confirmed = confirmedPurchasing.get(product.sku);
  if (confirmed) return `<tr><td data-label="Product"><span class="procurement-sku">${escapeHtml(product.sku)}</span><a class="procurement-product-link" href="${product.previewPath}">${escapeHtml(product.title)}</a></td><td data-label="Availability">Confirm by quotation</td><td data-label="Standard Packing">${confirmed.packWeightsGrams.length ? `${confirmed.packWeightsGrams.join(' / ')} g/bag` : 'Confirm by quotation'}</td><td data-label="MOQ">${escapeHtml(confirmed.moq)}</td><td data-label="Sample Time">Confirm with sales</td><td data-label="Estimated Lead Time">Dispatch: ${escapeHtml(confirmed.dispatchLeadTime)}</td></tr>`;
  const packing = product.sku === 'YX4109' ? '500 g/bag' : '100 pcs/bag';
  if (collection.key === 'christmas') {
    return `<tr><td data-label="Product"><span class="procurement-sku">${escapeHtml(product.sku)}</span><a class="procurement-product-link" href="${product.previewPath}">${escapeHtml(product.title)}</a></td><td data-label="Availability"><span class="availability-badge">Confirm by quotation</span></td><td data-label="Standard Packing">${packing}</td><td data-label="MOQ">To be discussed based on SKU and packaging</td><td data-label="Sample Time">3–7 days</td><td data-label="Estimated Lead Time">To be confirmed after quantity and packaging review</td></tr>`;
  }
  return `<tr><td data-label="Product"><span class="procurement-sku">${escapeHtml(product.sku)}</span><a class="procurement-product-link" href="${product.previewPath}">${escapeHtml(product.title)}</a></td><td data-label="Availability"><span class="availability-badge">Available for inquiry</span></td><td data-label="Standard Packing">${packing}</td><td data-label="MOQ">Negotiable*</td><td data-label="Sample Time">3–7 days*</td><td data-label="Estimated Lead Time">10–20 days*</td></tr>`;
}

function procurementGuide(collection, products, previewPath) {
  const procurementProducts = [...products];
  if (collection.key === 'christmas') {
    const relatedProduct = catalog.products.find((item) => item.sku === 'YX4109' && item.category === 'polymer-clay-slices');
    if (!relatedProduct) throw new Error('Missing Christmas procurement product YX4109');
    procurementProducts.push(relatedProduct);
  }
  const intro = collection.key === 'christmas'
    ? 'Use this guide to compare the slime shortlist and related polymer clay option before requesting a quotation. Availability means the SKU can be discussed for an order; it is not a real-time inventory promise.'
    : 'Use this guide to shortlist products before requesting a quotation. Availability means the SKU can be discussed for an order; it is not a real-time inventory promise.';
  const quoteParams = new URLSearchParams({
    source: `${collection.key}-procurement-guide`,
    source_page: previewPath,
    collection: collection.key
  });
  return `<section class="section procurement-guide" aria-labelledby="${collection.key}-procurement-heading"><div class="container"><div class="section-head"><span class="eyebrow">Wholesale order information</span><h2 id="${collection.key}-procurement-heading">${collection.h1.replace(' Slime Charms Wholesale', '')} procurement terms at a glance</h2><p>${escapeHtml(intro)}</p></div><div class="procurement-table-wrap"><table class="procurement-table"><thead><tr><th scope="col">Product</th><th scope="col">Availability</th><th scope="col">Standard Packing</th><th scope="col">MOQ</th><th scope="col">Sample Time</th><th scope="col">Estimated Lead Time</th></tr></thead><tbody>${procurementProducts.map((product) => procurementRow(product, collection)).join('')}</tbody></table></div><p class="procurement-note">${collection.key === 'christmas' ? 'Packing units shown are current reference formats. Current availability, final MOQ, sample timing and lead time depend on the selected SKU, quantity, packaging, customization and production review, and are confirmed in the quotation.' : '* Indicative only. Final MOQ, sample time and lead time depend on design complexity, packaging, customization, order quantity and material availability, and will be confirmed in the quotation.'}</p><div class="procurement-actions"><a class="btn btn-primary" href="/v2-preview/quote/?${quoteParams.toString().replaceAll('&', '&amp;')}">Request a confirmed quotation</a><a class="btn btn-light" href="/custom-solutions/">Discuss custom packing</a></div></div></section>`;
}

for (const collection of collections) {
  const products = collection.skus.map((sku) => {
    const product = catalog.products.find((item) => item.sku === sku && item.category === 'slime-charms');
    if (!product) throw new Error(`Missing ${collection.key} collection product ${sku}`);
    return product;
  });
  const previewPath = `/v2-preview/products/slime-charms/${collection.slug}/`;
  const productionPath = `/products/slime-charms-wholesale/${collection.slug}/`;
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Slime Charms', item: `${origin}/products/slime-charms-wholesale/` },
      { '@type': 'ListItem', position: 3, name: collection.h1, item: `${origin}${productionPath}` }
    ]
  };
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: collection.h1,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.title,
      url: `${origin}${product.productionPath}`
    }))
  };
  let html = `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width,initial-scale=1">\n  <title>${escapeHtml(collection.title)}</title>\n  <meta name="description" content="${escapeAttr(collection.description)}">\n  <meta name="robots" content="noindex,nofollow">\n  <link rel="stylesheet" href="/v2-preview/assets/site-v2.css">\n  <link rel="stylesheet" href="/v2-preview/assets/site-v2-fixes.css">\n  <link rel="stylesheet" href="/v2-preview/assets/product-directory.css">\n  <link rel="stylesheet" href="/v2-preview/assets/category-ux.css">\n  <style>${seasonalCollectionStyles}</style>\n  <script type="application/ld+json">${JSON.stringify(breadcrumbs).replaceAll('<', '\\u003c')}</script>\n  <script type="application/ld+json">${JSON.stringify(itemList).replaceAll('<', '\\u003c')}</script>${collection.key === 'christmas' ? `\n  ${christmasMiniHolidayItemListScript}` : ''}\n</head>\n<body data-page="slime-charms-seasonal">\n  <div data-site-header></div>\n  <main>\n    <section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="/v2-preview/">Home</a> / <a href="/v2-preview/products/slime-charms/">Slime Charms</a> / ${escapeHtml(collection.h1)}</div><span class="eyebrow">Seasonal wholesale collection</span><h1>${escapeHtml(collection.h1)}</h1><p>${escapeHtml(collection.intro)}</p><div class="actions"><a class="btn btn-primary" href="/v2-preview/quote/?source=${collection.key}-collection&amp;category=slime-charms&amp;landing_page=${encodeURIComponent(previewPath)}&amp;source_page=${encodeURIComponent(previewPath)}&amp;collection=${collection.key}">Request Seasonal Quote</a><a class="btn btn-light" href="/v2-preview/products/slime-charms/">Browse All Slime Charms</a></div></div></section>\n    <section class="section alt"><div class="container"><div class="section-head"><span class="eyebrow">Real catalog selection</span><h2>${products.length} catalog SKUs for ${escapeHtml(collection.key)} sourcing.</h2><p>Only real products already present in the HAIBUCRAFT catalog are shown here. Product mix, packaging, labeling, MOQ, lead time and destination requirements are confirmed in the quotation.</p></div><div class="product-grid-v2">${products.map((product) => collectionCard(product, collection)).join('')}</div></div></section>\n    ${collection.key === 'christmas' ? `${christmasMiniHolidayAddonsMarkup}\n    ` : ''}${procurementGuide(collection, products, previewPath)}
    <section class="section"><div class="container split"><div><span class="eyebrow">Seasonal planning</span><h2>Confirm the selling window before locking the assortment.</h2><ul class="checklist"><li>Shortlist exact product codes and target quantities.</li><li>Define mixed-pack ratios and whether every design must appear in each selling unit.</li><li>Confirm private-label bag, jar, label or carton requirements.</li><li>State destination country and required delivery window.</li><li>Request product-specific documentation where applicable.</li></ul></div><div class="card"><h3>Need a mixed seasonal program?</h3><p>Send several product codes in one inquiry so assortment, packing and timing can be reviewed together.</p><a class="btn btn-primary" href="/v2-preview/quote/?source=${collection.key}-collection-cta&amp;category=slime-charms&amp;landing_page=${encodeURIComponent(previewPath)}&amp;source_page=${encodeURIComponent(previewPath)}&amp;collection=${collection.key}">Start Seasonal Inquiry</a></div></div></section>\n    <section class="section alt" data-seasonal-buyer-content><div class="container"><div class="section-head"><span class="eyebrow">Buyer-fit guidance</span><h2>Plan a ${escapeHtml(collection.key)} assortment around real pack decisions.</h2></div><div class="card-grid"><article class="card"><h3>Who this shortlist fits</h3><p>${escapeHtml(collection.buyerFit)}</p></article><article class="card"><h3>Mix ratios and pack units</h3><p>${escapeHtml(collection.mixRatio)}</p></article><article class="card"><h3>Sampling and custom review</h3><p>${escapeHtml(collection.sampling)}</p></article><article class="card"><h3>Reverse-plan from arrival</h3><p>${escapeHtml(collection.reversePlan)}</p></article></div></div></section>\n    <section class="section alt"><div class="container"><div class="section-head"><span class="eyebrow">Related sourcing</span><h2>Continue from the seasonal collection.</h2></div><div class="actions"><a class="btn btn-light" href="/v2-preview/products/slime-charms/">All Slime Charms</a><a class="btn btn-light" href="/v2-preview/custom-solutions/">Custom &amp; Private Label</a><a class="btn btn-light" href="/v2-preview/quality-control/">Quality Checkpoints</a></div></div></section>\n  </main>\n  <div data-site-footer></div>\n  <script src="/v2-preview/assets/components.js"></script>\n  <script src="/v2-preview/assets/site-v2.js"></script><script src="/v2-preview/assets/inquiry-experience.js?v=20260929-simple" defer></script>\n</body>\n</html>\n`;
  if (collection.key === 'christmas') {
    const oldQuoteCard = `<div class="card"><h3>Need a mixed seasonal program?</h3><p>Send several product codes in one inquiry so assortment, packing and timing can be reviewed together.</p><a class="btn btn-primary" href="/v2-preview/quote/?source=christmas-collection-cta&amp;category=slime-charms&amp;landing_page=${encodeURIComponent(previewPath)}&amp;source_page=${encodeURIComponent(previewPath)}&amp;collection=christmas">Start Seasonal Inquiry</a></div>`;
    const christmasQuoteCard = `<div class="card seasonal-quote-card"><span class="eyebrow">Quote checklist</span><h3>Get a Christmas range quote</h3><p>Choose one or more SKU cards, then share your target quantity, packaging plan, destination and target arrival date. We will confirm MOQ, available options and lead time for the selected products.</p><ul class="checklist"><li>Selected SKU codes and target quantity</li><li>Bag, jar, label or carton requirements</li><li>Destination country and target arrival date</li></ul><a class="btn btn-primary" href="/v2-preview/quote/?source=christmas-collection-cta&amp;category=slime-charms&amp;landing_page=${encodeURIComponent(previewPath)}&amp;source_page=${encodeURIComponent(previewPath)}&amp;collection=christmas">Get Christmas Range Quote</a></div>`;
    html = html.replace('>Request Seasonal Quote</a>', '>Get Christmas Range Quote</a>').replace(oldQuoteCard, christmasQuoteCard);
  }
  const file = path.join(previewRoot, 'products', 'slime-charms', collection.slug, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html, 'utf8');

  const existingRoute = seoMap.routes.find((route) => route.productionPath === productionPath);
  const route = { previewPath, productionPath, title: collection.title, description: collection.description, type: 'website', index: true, generatedCollection: true, lastModified: collection.key === 'christmas' ? '2026-09-23' : '2026-09-21' };
  if (existingRoute) Object.assign(existingRoute, route);
  else seoMap.routes.push(route);

  const source = `v2-preview/products/slime-charms/${collection.slug}/index.html`;
  const destination = `products/slime-charms-wholesale/${collection.slug}/index.html`;
  const existingPage = migrationMap.pages.find((page) => page.productionPath === productionPath);
  const page = { source, destination, action: 'create', productionPath, generatedCollection: true };
  if (existingPage) Object.assign(existingPage, page);
  else migrationMap.pages.push(page);

  const sitemapEntry = `<url><loc>${origin}${productionPath}</loc><changefreq>weekly</changefreq><priority>0.85</priority></url>`;
  if (!sitemap.includes(`<loc>${origin}${productionPath}</loc>`)) {
    sitemap = sitemap.replace('</urlset>', `  ${sitemapEntry}\n</urlset>`);
  }
}

await writeFile(seoMapPath, `${JSON.stringify(seoMap, null, 2)}\n`, 'utf8');
await writeFile(migrationMapPath, `${JSON.stringify(migrationMap, null, 2)}\n`, 'utf8');
await writeFile(sitemapPath, sitemap, 'utf8');

console.log('SEO growth sprint source generated: 9 unique Polymer Clay detail enhancements, 4 optimized category hubs, ItemList/CollectionPage data, internal links, and Halloween/Christmas collection pages.');
