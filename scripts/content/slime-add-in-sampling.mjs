import { readFileSync } from 'node:fs';

const load = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const catalog = load('../../v2-preview/assets/product-catalog.json').products;
const batches = [
  'haibu-new-products-20261026-monica.json',
  'issue-12-slime-products.json',
  'haibu-new-products-20261019.json',
  'haibu-new-products-20261102-monica-36.json',
  'haibu-new-products-20261102-monica-37.json'
].flatMap(file => load('../data/' + file).products);

const choices = [
  ['SLM10060', 'slime-charms', 'Rose, heart and lip mix', 'Check which motifs are required in a retail pack.'],
  ['SLM10058', 'slime-charms', 'Sea-themed mix', 'Separate the larger focal pieces before setting a filler ratio.'],
  ['SLM10005', 'slime-charms', 'Pastel animal mix', 'Check whether every kit needs the same animal design.'],
  ['SLM2054', 'slime-charms', 'Penguin winter clay mix', 'Compare pattern visibility in the intended base.'],
  ['SLM26438', 'slime-charms', 'Tropical bird and palm mix', 'Confirm both motifs are present if both are required.'],
  ['YX053', 'polymer-clay-slices', 'Dragon fruit slices', 'Check whether the dark seed pattern stays visible.'],
  ['YX329', 'polymer-clay-slices', 'Green leaf slices', 'Compare the green accent against the planned fruit colors.'],
  ['YX625', 'polymer-clay-slices', 'Red heart slices', 'Compare the heart outline in clear and opaque bases.'],
  ['YX076', 'polymer-clay-slices', 'Apple cross-section slices', 'Check that the cross-section remains legible at the planned dose.'],
  ['YX273', 'polymer-clay-slices', 'Christmas hat slices', 'Check orientation and fit before approving the kit layout.']
];

const references = choices.map(([sku, category, label, check]) => {
  const product = catalog.find(item => item.sku === sku && item.category === category);
  const source = batches.find(item => item.sku === sku);
  if (!product || !source?.sourcePacking || !source?.dimensions) throw new Error(`Missing sampling reference: ${sku}`);
  return { product, source, label, check };
});

export const slimeAddInSamplingArticle = {
  slug: 'slime-add-ins-sample-test',
  category: 'Slime & Polymer Clay',
  title: 'How to Sample Slime Add-Ins Before a Bulk Order',
  seoTitle: 'How to Test Slime Charms & Clay Sprinkles Before Buying Bulk | HAIBU',
  description: 'Compare ten real slime charm and polymer clay sprinkle references. Use a repeatable sample check to choose focal charms, filler and quantities for a bulk order.',
  datePublished: '2026-11-29',
  dateModified: '2026-11-29',
  lastReviewed: 'November 29, 2026',
  scopeReview: false,
  inquirySource: 'slime-add-in-sampling',
  inquiryCategory: 'slime-charms',
  dek: 'Run a small comparison in your own slime base before approving a larger order. Record the exact code, amount added and observation time.',
  sections: [
    ['Decide which pieces carry the design', 'Choose the motif a buyer should see first. If every retail unit needs one focal charm, specify that piece count. Use net weight for the smaller filler when the visual balance matters more than the number of individual slices.'],
    ['Change one variable at a time', 'Make two equal portions from the same batch of slime. Keep one unchanged and add a measured amount of one SKU to the other. Use the same containers, light and observation times. Record how easily the motifs can be seen, how the mix handles and whether any visible color transfer occurs.'],
    ['Compare a clay accent with a premixed pack', 'A single motif such as YX625 lets the buyer control how much red goes into the base. A mixed pack such as SLM10060 introduces several motifs at once. Log the actual sample contents and decide which designs, if any, have to appear in every retail unit.'],
    ['Turn your trial into a purchasing number', 'As an example, if your trial uses 2 g of filler per kit, 250 kits require 500 g before any packing allowance. A separate requirement of one focal charm per kit means 250 pieces. Confirm the allowance, selected pack units and assortment with the supplier before ordering.'],
    ['Keep a record for the next order', 'Save the SKU, sample date, photo under consistent lighting, amount per kit and the accepted assortment. These records make a repeat order easier to check when you change the base, packaging or selling season.']
  ],
  workingTable: {
    caption: 'Ten HAIBU catalog references. Dimensions and packing are source listings. Sample instructions are suggested checks, with results depending on your own base and process.',
    headings: ['SKU', 'Design', 'Source size', 'Source packing', 'What to check'],
    rows: references.map(({ product, source, label, check }) => [product.sku, label, source.dimensions, source.sourcePacking, check])
  },
  checklist: ['Exact SKU and sample date', 'Base batch and trial dose', 'Focal pieces per kit', 'Filler weight per kit', 'Accepted motif mix', 'Packing and destination requirements'],
  note: 'These are decorative craft components. Confirm contents, intended use and packing for the selected SKU and market.',
  links: [
    ...references.map(({ product, label }) => [product.sku + ' · ' + label, product.previewPath]),
    ['Compare piece-count and net-weight packaging', '/v2-preview/blog/craft-supply-piece-count-net-weight/']
  ]
};
