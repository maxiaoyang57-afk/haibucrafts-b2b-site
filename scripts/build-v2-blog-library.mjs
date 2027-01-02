import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { customizationGuide } from './content/customization-guide.mjs';
import { octoberArticles } from './content/blogs-20261017.mjs';
import { christmasFamilyGiftArticle } from './content/christmas-family-gifts.mjs';
import { keychainComponentsArticle } from './content/keychain-components.mjs';
import { strawberryBuyingArticle } from './content/strawberry-slices.mjs';
import { photoSourcingArticle } from './content/photo-sourcing.mjs';
import { phoneCaseResinCharmsArticle } from './content/phone-case-resin-charms.mjs';
import { slimeAddInSamplingArticle } from './content/slime-add-in-sampling.mjs';
import { oceanPhoneCaseArticle } from './content/ocean-phone-case-video.mjs';
import { buyingGuides, renderBuyingGuide } from './content/buying-guides-20261217.mjs';

const root = process.cwd();
const previewRoot = path.join(root, 'v2-preview');
const blogRoot = path.join(previewRoot, 'blog');
const seoMapPath = path.join(previewRoot, 'seo-production-map.json');
const migrationMapPath = path.join(previewRoot, 'production-config', 'file-migration-map.json');
const sitemapPath = path.join(previewRoot, 'production-config', 'sitemap.xml');

const articles = [
  {
    "slug": "bulk-sequins-pieces-per-gram",
    "category": "Sequin Buying Guide",
    "title": "How Many Sequins Are in a 500 g Bag?",
    "seoTitle": "Bulk Sequins by Weight — How Many Pieces per Gram? | HAIBU",
    "description": "Estimate pieces per gram from three samples of bulk sequins. See how a small change in weight can leave a 600-kit order five kits short.",
    "datePublished": "2026-12-28",
    "dateModified": "2026-12-28",
    "lastReviewed": "December 28, 2026",
    "scopeReview": false,
    "inquirySource": "sequin-count-guide",
    "inquiryCategory": "sequins-glitter-confetti",
    "inquirySku": "MA059",
    "inquiryName": "MA059 Star Confetti",
    "dek": "A 500 g bag can cover 625 kits on paper and still leave you five kits short of a 600-kit order. In this example, the difference comes down to six hundredths of a gram in a counted sample.",
    "introduction": "To estimate pieces per gram, divide the number of sequins you counted by their net weight in grams. Multiply by the usable bag weight, then divide by the number required per kit. Round down to complete kits. If your label promises an exact count, check that count before sealing each pack.",
    "image": {
      "src": "/assets/images/products/batch-2026-10-18-supplement/ma059/ma059-rainbow-star-glitter-confetti-01.jpg",
      "width": 642,
      "height": 604,
      "alt": "MA059 loose four-point stars in mixed colors",
      "caption": "MA059 four-point stars. The catalog lists 4 mm and 500 g per bag. Confirm the current net fill, color selection and order minimum separately."
    },
    "sections": [
      [
        "Decide what the kit promises",
        "A refill pouch marked by weight can be filled on a scale. A kit with 200 stars needs a count check. A kit with 100 silver stars and 100 blue stars needs two separate counts. A mixed bag can meet the total weight while running out of blue halfway through packing.",
        {
          "id": "brief",
          "paragraph": "For an order that depends on color, request separate colors or ask for a counted assortment. Check availability before printing the kit label."
        }
      ],
      [
        "Weigh three groups from the same lot",
        "Take material from three parts of the bag. Set the empty tray on the scale and zero it. Count 300 usable stars onto the tray, spreading them out so you can separate any that cling together. Record the net weight, empty the tray and repeat twice.",
        {
          "id": "sample",
          "paragraph": "If the scale barely changes when you add pieces, count a larger group or use a finer scale. Keep the group size the same across all three readings. Repeat the exercise when the shape, finish or lot changes."
        }
      ],
      [
        "Could one bag cover 600 kits?",
        "Suppose the three groups weigh 1.14 g, 1.20 g and 1.26 g. These are illustrative readings, with no allowance for damaged pieces or spills. Together they give 900 ÷ 3.60 = 250 pieces per gram. At that average, 500 g yields an estimated 125,000 stars, enough for 625 kits of 200.",
        {
          "id": "yield",
          "paragraph": "Now use the heaviest group. Each kit takes 200 × 1.26 ÷ 300 = 0.84 g. A 500 g bag would fill 595 complete kits at that rate. The last five kits would take the order to 504 g. This is one planning scenario. A new lot can fall outside the sample range."
        }
      ],
      [
        "What to do about a 4 g gap",
        "Ask whether a small top-up from the same lot is available. If the supplier sells only whole 500 g bags, compare the cost of two bags with a quote for 600 counted pouches. Add any sample stock or packing allowance before rounding up the order.",
        {
          "id": "purchase",
          "paragraph": "Keep a labeled portion of the approved lot. When the next bag arrives, compare the weight of another 300 stars and hand-count a trial pouch before using the old scale setting."
        }
      ],
      [
        "A quote request you can reuse",
        "“Please quote MA059 for 600 pouches of 200 four-point stars each, mixed colors accepted. We need 120,000 usable pieces. Please compare loose bags with counted pouches, confirm the net weight per bag and explain how you check the count. Can you provide a sample from the proposed lot?”",
        {
          "id": "quote",
          "paragraph": "Add your delivery country, postal code, required arrival date and any label artwork. Ask for the minimum order and freight for each packing option."
        }
      ]
    ],
    "workingTable": {
      "caption": "Example yield for a 500 g net bag at 200 pieces per kit",
      "headings": [
        "Basis",
        "Grams per kit",
        "Full kits"
      ],
      "rows": [
        [
          "1.14 g per 300",
          "0.76 g",
          "657"
        ],
        [
          "1.20 g per 300",
          "0.80 g",
          "625"
        ],
        [
          "1.26 g per 300",
          "0.84 g",
          "595"
        ]
      ]
    },
    "checklist": [
      "Product code and lot reference",
      "Pieces per pouch and color requirements",
      "Net sample weights and scale precision",
      "Loose bags or counted pouches",
      "Destination, postal code and arrival date"
    ],
    "note": "These sample weights illustrate the calculation. Actual MA059 yield requires a counted sample from the lot you plan to buy.",
    "links": [
      [
        "MA059 four-point stars",
        "/v2-preview/products/sequins-glitter-confetti/ma059-rainbow-star-glitter-confetti/"
      ],
      [
        "Browse bulk sequins and confetti",
        "/v2-preview/products/sequins-glitter-confetti/"
      ],
      [
        "More buying guides",
        "/v2-preview/blog/"
      ]
    ]
  },
  {
    "slug": "spring-shaker-card-sequin-mixes",
    "category": "Seasonal Paper Crafts",
    "title": "Shaker Card Supplies and Craft Sequins for Spring Holidays",
    "seoTitle": "Shaker Card Supplies and Craft Sequins for Spring | HAIBU",
    "description": "Choose craft sequins for Valentine’s Day, Easter and Mother’s Day shaker cards. Test how the pieces move and estimate bulk quantities for a print run.",
    "datePublished": "2026-12-25",
    "dateModified": "2026-12-25",
    "lastReviewed": "December 25, 2026",
    "scopeReview": false,
    "inquirySource": "spring-shaker-cards",
    "inquiryCategory": "sequins-glitter-confetti",
    "inquirySku": "MA602",
    "inquiryName": "Pastel Mini Heart Sequins",
    "dek": "Stand a shaker card upright before you seal it. Do the hearts settle inside the printed envelope, or do they cover the greeting? A quick test with a paper mock-up can save a stationery shop an entire print run.",
    "introduction": "If you’re buying card making supplies for three spring collections, start with one window shape, one backing stock and a sample of MA274 round confetti. Change the printed scene and the second shape for each holiday. Keep the shapes in separate bags until you’ve tested how they move together.",
    "image": {
      "src": "/assets/images/products/pastel-mini-heart-sequins.webp",
      "width": 1000,
      "height": 1000,
      "alt": "Pastel mini heart sequins, product code MA602",
      "caption": "MA602 · Pastel mini hearts for the moving layer of a Valentine card or gift tag."
    },
    "sections": [
      [
        "Valentine’s Day • A pocket full of hearts",
        "For a Valentine confetti mix, pair MA602 pastel heart sequins with MA274 rounds. Print an open envelope near the bottom of the window. Add the hearts first, then sprinkle in the rounds a pinch at a time. Tap the card on the table. Stop adding rounds while the hearts still sit below the greeting.",
        {
          "id": "hearts",
          "paragraph": "For a matching gift tag, trace the smaller opening on paper first. Lay a heart in its narrowest corner. If it turns sideways and catches, try a wider opening or place one heart on the outside as a fixed accent."
        }
      ],
      [
        "Easter • Butterflies over an egg hunt",
        "For an Easter shaker card, print three eggs in the grass along the bottom edge. Add MA601 pastel butterfly confetti and just enough rounds to scatter between the eggs. Leave the upper half of the window clear so the butterflies have room to travel when you tilt the card.",
        {
          "id": "easter",
          "image": {
            "src": "/assets/images/products/pastel-butterfly-confetti-bowl.webp",
            "width": 1000,
            "height": 1000,
            "alt": "Pastel butterfly confetti, product code MA601",
            "caption": "MA601 · Test the full wingspan in a curved window before approving the cut."
          },
          "paragraph": "Try a sample cut from the egg-shaped die you plan to use. If a wing sticks at the narrow end, fix a butterfly on the backing outside the moving area and let the rounds move inside. The egg artwork comes from your printed card."
        }
      ],
      [
        "Mother’s Day • A bouquet with a handwritten tag",
        "Print a vase and stems on the backing. Attach a few MA601 butterflies around the outside of the window. Put MA602 hearts inside so they gather at the rim of the vase. Tie the matching tag below the window and leave the name panel clear.",
        {
          "id": "bouquet",
          "paragraph": "Place the finished card in its envelope and pull it out by the fold. If the raised wings snag, move those pieces inside a wider paper border. Photograph the card upright beside its matching tag to check the pair at listing size."
        }
      ],
      [
        "How much shaker filler goes in each card?",
        "Make two test cards with the same paper, clear film and spacer depth. Place the same number of hearts in both. Add one small scoop of rounds to the first and two to the second. Tilt each card left, right and upright. Choose the lighter fill if the sequins move freely and the greeting stays visible in both samples.",
        {
          "id": "trial",
          "image": {
            "src": "/assets/images/products/batch-2026-10-18-supplement/ma274/ma274-mixed-round-craft-confetti-sequins-01.jpg",
            "width": 570,
            "height": 612,
            "alt": "Mixed Round Craft Confetti Sequins product reference, product code MA274",
            "caption": "MA274 · Mixed round craft confetti. The catalog lists 4–6 mm. Check clearance with your own spacer and window."
          },
          "paragraph": "Weigh the loose rounds for ten approved cards together. For example, if they weigh 6 g, each card takes 0.6 g on average. For 150 cards that use rounds, plan 90 g before samples and spares. Count any butterflies promised per card on a separate line."
        }
      ],
      [
        "How to order bulk sequins for a print run",
        "When you request a quote for wholesale sequins, send a photo of the upright card, a short tilt video and the inside width and depth of the window. List each design separately. For example, a run of 150 Easter cards with two butterflies per card needs 300 butterflies in addition to the 90 g of rounds in the example above. Ask which pack sizes cover each quantity and what the samples will cost.",
        {
          "id": "order",
          "paragraph": "Keep one sealed card and a small bag of each approved component with your other greeting card supplies. When new stock arrives, compare the shades on the same paper and repeat the tilt test. A change in finish can make a name behind the window harder to read."
        }
      ]
    ],
    "workingTable": {
      "caption": "Three combinations to sample",
      "headings": [
        "Occasion",
        "Start with",
        "Pair with"
      ],
      "rows": [
        [
          "Valentine’s Day",
          [
            "MA602 mini hearts",
            "/v2-preview/products/sequins-glitter-confetti/ma602-pastel-mini-heart-sequins/"
          ],
          [
            "MA274 rounds",
            "/v2-preview/products/sequins-glitter-confetti/ma274-mixed-round-craft-confetti-sequins/"
          ]
        ],
        [
          "Easter",
          [
            "MA601 butterflies",
            "/v2-preview/products/sequins-glitter-confetti/ma601-pastel-butterfly-confetti-bowl/"
          ],
          [
            "MA274 rounds",
            "/v2-preview/products/sequins-glitter-confetti/ma274-mixed-round-craft-confetti-sequins/"
          ]
        ],
        [
          "Mother’s Day",
          [
            "MA602 mini hearts",
            "/v2-preview/products/sequins-glitter-confetti/ma602-pastel-mini-heart-sequins/"
          ],
          [
            "MA601 butterflies",
            "/v2-preview/products/sequins-glitter-confetti/ma601-pastel-butterfly-confetti-bowl/"
          ]
        ]
      ]
    },
    "checklist": [
      "Window width and depth",
      "Photo after the contents settle",
      "Quantity by code and unit",
      "Acceptable colors",
      "Destination and arrival date"
    ],
    "note": "The cards, tags and sample weights are design examples. Confirm pack options for each sequin code separately. Paper, printed artwork and finished stationery are project materials.",
    "links": [
      [
        "Pastel mini heart sequins · MA602",
        "/v2-preview/products/sequins-glitter-confetti/ma602-pastel-mini-heart-sequins/"
      ],
      [
        "Pastel butterfly confetti · MA601",
        "/v2-preview/products/sequins-glitter-confetti/ma601-pastel-butterfly-confetti-bowl/"
      ],
      [
        "Mixed round confetti · MA274",
        "/v2-preview/products/sequins-glitter-confetti/ma274-mixed-round-craft-confetti-sequins/"
      ],
      [
        "Check sequin size against a shaker window",
        "/v2-preview/blog/sequin-size-chart-shaker-cards/"
      ],
      [
        "Browse wholesale sequins and confetti",
        "/v2-preview/products/sequins-glitter-confetti/"
      ],
      [
        "Plan a seasonal craft assortment",
        "/v2-preview/blog/seasonal-craft-assortment-planning/"
      ]
    ]
  },
  {
    slug: 'flower-slime-add-ins',
    category: 'Slime & Packaging',
    title: 'Flower Slime Add‑Ins: Top the Jar or Pack a DIY Pouch?',
    seoTitle: 'Flower Slime Add-Ins: Topped Jars vs. DIY Pouches | HAIBU',
    description: 'Would your customers rather open a finished flower garden or plant it themselves? Compare two ways to pack pastel slime charms for a 120-jar launch.',
    datePublished: '2026-12-14', dateModified: '2026-12-14', lastReviewed: 'December 14, 2026', scopeReview: false,
    inquirySource: 'flower-slime-guide', inquiryCategory: 'slime-charms', inquirySku: 'SLM10008', leadPhoto: true, inquiryName: 'Pastel Flower Slime Charm Mix',
    dek: 'Imagine a pastel flower surrounded by tiny, multicolored polymer clay slices. Should customers see that garden when they lift the lid, or get to plant the flower themselves? Pick the moment you want in the first three seconds of your launch video.',
    introduction: 'Start with one sample of SLM10008 and two identical jars of your own slime. Decorate one jar as a ready-to-open gift. Leave the other plain and pack the decorations alongside it for a DIY kit. The jars and slime are your display materials. The product shown here is the decorative mix.',
    image: { src: '/assets/images/products/batch-2026-08/slm10008/slm10008-pastel-flower-slime-charms-01.webp', width: 1000, height: 1000, alt: 'Large pastel flowers around a mix of small colorful decorations on a white dish', caption: 'SLM10008 · Pastel Flower Slime Charm Mix. The photo shows the assortment. Ask which colors and how many large flowers your chosen pack will include.' },
    sections: [
      ['A garden under the lid', 'Leave a crescent of the base uncovered. Place one large flower off center and trail the small pieces along one edge. For a clear lid, photograph the closed jar. For an opaque lid, film the moment it comes off. If a label hides the flower, move the label before adding more decorations.', { id: 'gift-jar', paragraph: 'Pack a sample in your shipping box and send it through your usual route. Ask the recipient to photograph it before opening. If the flower has sunk or shifted, a top view taken at the packing bench may promise a scene your customer never sees.' }],
      ['A DIY pouch for the final touch', 'Film a hand sprinkling the small pieces, then pressing the last flower into the center. Try the words “Plant your own garden” on the insert. Show the unopened pouch beside the jar in the listing so customers know they will finish the design themselves.', { id: 'diy-pouch', image: {src: '/assets/images/products/batch-2026-08/slm10008/slm10008-pastel-flower-slime-charms-05.webp', width: 1000, height: 1000, alt: 'A hand holding pastel flower charms and smaller pieces from SLM10008', caption: 'Look at the difference in scale. Check that the largest flower fits through the pouch opening and leaves room at the top for a clean seal.'}, paragraph: 'Give a packed sample to someone who has never seen the video. Watch what they do first. If they tip everything in at once, try printing “Save the big flower for last” on the card.' }],
      ['What does a 120-jar launch actually need?', 'For example, allow one large flower plus 2 g of small polymer clay slices per jar. For 120 jars, that comes to 120 large flowers plus 240 g of small slices before samples or spares. The 240 g excludes the flowers. A 240 g bag of mixed decorations would include their weight and would not guarantee 120 flowers.', {id:'launch', emphasis:'120 large flowers plus 240 g of small slices', paragraph:'This is a custom packing request. The listing gives a typical minimum of 100 bags, subject to confirmation for your chosen packaging. Ask whether individual portions are available and what minimum applies. If every jar must feature a yellow flower, ask for a separate quote for that color. If several shades work, photograph the approved range and describe it as assorted. That gives you a second option if sorting by color adds too much cost.'}],
      ['Compare the cost of a finished jar', 'Time your team packing ten jars each way, including sealing and checking the contents. Multiply the time difference by 12 for this example. If pouches save five minutes per ten jars, that frees one hour across 120 jars. Compare that hour of labor with the extra quoted cost of pouches, labels and freight.', {id:'cost', note:'Use the same destination and delivery date for both quotes. Divide the total cost of materials, packing, labor and delivery by the number of jars that pass your final check.'}],
      ['Ask HAIBU for two comparable options', '“We plan to decorate 120 jars with SLM10008. Can you quote two options? For loose packing, we need 120 large pastel flowers and 240 g of small polymer clay slices packed separately. For individual packing, we need 120 sealed pouches, each with one large flower plus 2 g of slices. Can you confirm feasibility, colors, minimum order and sample cost for each option? Please include freight to [postal code, country] and confirm whether delivery by [date] is possible.”']
    ],
    workingTable: {
      caption: 'What should you check on the first sample?',
      headings: ['Your priority', 'Try first', 'Check before ordering'],
      rows: [['A gift ready to open', 'Topped jar', 'Flower position after shipping'], ['A hands-on reveal', 'DIY pouch', 'One large flower in each portion'], ['One flower color across all jars', ['Request a color sample of SLM10008', '/v2-preview/products/slime-charms/slm10008-pastel-flower-slime-charm-mix/'], 'Sorting feasibility and extra cost']]
    },
    checklist: ['SLM10008 and jar count', 'Flower count and colors', 'Slice weight excluding the flower', 'Loose or portioned', 'Sample and packing costs', 'Postal code and arrival date'],
    note: 'The jar designs and quantities are planning examples. HAIBU lists decorative components. Confirm sorting, pouch packing and availability in writing before advertising the finished set.',
    links: [['View all six SLM10008 product photos', '/v2-preview/products/slime-charms/slm10008-pastel-flower-slime-charm-mix/'], ['Test the mix in your own slime base', '/v2-preview/blog/slime-add-ins-sample-test/'], ['Browse more slime charm mixes', '/v2-preview/products/slime-charms/']]
  },
  slimeAddInSamplingArticle,
  oceanPhoneCaseArticle,
  phoneCaseResinCharmsArticle,
  keychainComponentsArticle,
  photoSourcingArticle,
  strawberryBuyingArticle,
  christmasFamilyGiftArticle,
  ...octoberArticles,
  customizationGuide,
  {
    slug: 'how-to-prepare-a-wholesale-product-brief',
    category: 'Buying Guide',
    title: 'How to Prepare a Wholesale Product Brief',
    seoTitle: 'Wholesale Product Brief Guide | HAIBUCRAFT',
    description: 'Prepare a clearer wholesale inquiry by defining product codes, quantities, intended use, packaging, destination and approval requirements.',
    dek: 'A complete brief reduces quotation revisions and separates product, packaging and market requirements before sampling begins.',
    sections: [
      ['Identify the exact product', 'List the category, product code, reference image and required variation. For a mixed assortment, state every selected code and the intended ratio.'],
      ['State quantity in a usable unit', 'Clarify whether the target is pieces, grams, bags, jars, sets or cartons. A number without a unit cannot support a reliable packing or pricing review.'],
      ['Explain intended use and market', 'State whether the item is for slime, nail art, resin crafts, shaker fillers or another application. Include the destination country and expected age grading.'],
      ['Define packaging and approval criteria', 'Specify pack weight or piece count, label and barcode needs, warning text, color range, dimensions, assortment balance and acceptable surface finish.']
    ],
    checklist: ['Product category and codes', 'Quantity and unit', 'Destination and intended use', 'Packaging format', 'Artwork and barcode files', 'Sample approval criteria'],
    note: 'MOQ, lead time and documentation should be confirmed after the product, packaging and destination scope are defined.',
    links: [['Product Directory', '/v2-preview/products/'], ['Custom Solutions', '/v2-preview/custom-solutions/'], ['Request Quote', '/v2-preview/quote/?source=blog-resource&article=product-brief']]
  },
  {
    slug: 'sample-approval-checklist',
    category: 'OEM & Custom',
    title: 'Sample Approval Checklist for Custom Craft Supplies',
    seoTitle: 'Sample Approval Checklist Before Bulk Production | HAIBUCRAFT',
    description: 'Use this sample approval checklist before bulk production to confirm the SKU, dimensions, finish, assortment, packaging and written revision version.',
    dek: 'Use one written approval record before bulk production so the selected sample, requirements and later revisions stay traceable.',
    sections: [
      ['Record the sample identity', 'Assign a product code or project reference, revision date and image set. Keep one approved version so later comments do not refer to different samples.'],
      ['Check measurable features', 'Record dimensions, piece count, pack weight, assortment ratio and label placement. Use tolerances only when they have been discussed and approved.'],
      ['Review appearance consistently', 'Compare color direction, surface finish, print position, glitter distribution and visible defects under a repeatable viewing condition.'],
      ['Control every change in writing', 'After approval, document requested changes, affected files and the new revision. A chat message alone should not replace the final approval record.']
    ],
    checklist: ['Product and revision code', 'Reference images', 'Dimensions and count', 'Color and finish', 'Packout and label', 'Written deviations'],
    note: 'A sample approval is an operational reference. It does not replace product-specific laboratory testing or market compliance review.',
    links: [['Custom Solutions', '/v2-preview/custom-solutions/'], ['Manufacturing', '/v2-preview/manufacturing/'], ['Quality Control', '/v2-preview/quality-control/']]
  },
  {
    slug: 'packaging-quality-checkpoints',
    category: 'Quality & Packaging',
    title: 'Packaging and Quality Checkpoints for B2B Orders',
    seoTitle: 'B2B Packaging Quality Checkpoints | HAIBUCRAFT',
    description: 'Define pack count, labels, warnings, barcodes, cartons, quantity reconciliation and pre-shipment packaging checks for wholesale craft orders.',
    dek: 'Packaging instructions become more reliable when every count, label and carton requirement has a named checkpoint.',
    sections: [
      ['Define the selling unit', 'State piece count or net weight, inner-pack quantity and carton quantity. Use the same unit in the quotation, packing list and inspection record.'],
      ['Approve artwork and variable data', 'Confirm label size, logo, barcode, warnings, country information and lot or date fields. Freeze the approved artwork revision before printing.'],
      ['Check packout and protection', 'Review sealing, empty space, dividers, inner bags and carton strength against the product shape and transport route.'],
      ['Reconcile finished quantities', 'Compare packed units, spare components, rejected items and carton totals. Resolve differences before shipping documents are finalized.']
    ],
    checklist: ['Unit count or weight', 'Approved artwork', 'Barcode verification', 'Warnings and labels', 'Inner protection', 'Carton reconciliation'],
    note: 'Packaging checks verify the approved packout. They do not establish legal labeling compliance without a market-specific review.',
    links: [['Quality Control', '/v2-preview/quality-control/'], ['Manufacturing', '/v2-preview/manufacturing/'], ['Sample Approval Guide', '/v2-preview/blog/sample-approval-checklist/']]
  },
  {
    slug: 'planning-a-mixed-sku-wholesale-order',
    category: 'Order Planning',
    title: 'How to Plan a Mixed-SKU Wholesale Craft Order',
    seoTitle: 'Mixed-SKU Wholesale Order Planning | HAIBUCRAFT',
    description: 'Plan a mixed-SKU craft order by fixing product codes, quantities, pack formats, assortment ratios and carton-level reconciliation rules.',
    dek: 'Mixed orders are easier to quote and inspect when the assortment is treated as a controlled list rather than a general theme request.',
    sections: [
      ['Build one SKU matrix', 'List each product code, image, color or style, quantity and unit. Avoid combining several products under one informal nickname.'],
      ['Separate stock and custom requirements', 'Mark standard items, custom colors, buyer artwork and special packaging separately because they may follow different confirmation steps.'],
      ['Define assortment ratios', 'For mixed bags or sets, state the target ratio, acceptable variation and whether every design must appear in each selling unit.'],
      ['Plan carton reconciliation', 'Agree how mixed cartons will be labeled and how totals will be reported by SKU, selling unit and carton.']
    ],
    checklist: ['SKU matrix', 'Quantity by code', 'Stock versus custom', 'Mix ratio', 'Selling-unit format', 'Carton labels'],
    note: 'Mixed-order feasibility, MOQ and scheduling depend on the selected SKUs and packing structure and must be confirmed in the quotation.',
    links: [['Product Directory', '/v2-preview/products/'], ['Slime Charms', '/v2-preview/products/slime-charms/'], ['Prepare a Product Brief', '/v2-preview/blog/how-to-prepare-a-wholesale-product-brief/']]
  },
  {
    slug: 'private-label-packaging-brief',
    category: 'Private Label',
    title: 'Private-Label Packaging Brief for Craft Products',
    seoTitle: 'Private Label Packaging Brief | HAIBUCRAFT',
    description: 'Prepare a private-label packaging brief covering pack format, artwork, barcode, warning text, approval files and carton identification.',
    dek: 'A packaging brief should connect the buyer artwork to a specific product, pack size and destination requirement.',
    sections: [
      ['Choose the packaging structure', 'Define pouch, jar, box or counted pack, including dimensions, material preference, closure and display requirements.'],
      ['Prepare production-ready artwork', 'Supply the correct file format, dimensions, bleed, color references and font handling. Identify the final approved revision clearly.'],
      ['Separate buyer content from required content', 'List branding, marketing copy and design preferences separately from barcodes, warnings, country information and other market-driven fields.'],
      ['Approve a packed sample', 'Review the actual product inside the proposed pack. Check fill level, readability, sealing, barcode scan and carton presentation.']
    ],
    checklist: ['Pack type and size', 'Artwork revision', 'Barcode data', 'Warning copy', 'Packed sample', 'Master-carton mark'],
    note: 'The buyer remains responsible for approving market-specific label content. Packaging capability does not create a blanket compliance guarantee.',
    links: [['Custom Solutions', '/v2-preview/custom-solutions/'], ['Packaging Checkpoints', '/v2-preview/blog/packaging-quality-checkpoints/'], ['Request Quote', '/v2-preview/quote/?source=blog-resource&article=private-label-packaging']]
  },
  {
    slug: 'craft-product-document-checklist',
    category: 'Compliance Scope',
    title: 'Craft Product Compliance Document Checklist',
    seoTitle: 'Craft Product Document Checklist | HAIBUCRAFT',
    description: 'Review supplier, product, sample, standard, issue date and market scope before relying on a craft-product test report or certificate.',
    dek: 'A document is useful only when its named company, product, sample and standard match the item and market being reviewed.',
    sections: [
      ['Match the named company', 'Check the applicant, manufacturer, supplier or audit site shown on the document. Do not assume one entity name automatically covers another.'],
      ['Match the product and sample', 'Compare model numbers, product descriptions, materials, colors and sample photographs with the SKU being purchased.'],
      ['Read the standard and result', 'Confirm the cited test method, tested clauses, result and any age grading or intended-use limitation.'],
      ['Check dates and document type', 'Separate test reports, certificates, declarations and social-audit summaries. Review issue date, monitoring window and any stated expiry.']
    ],
    checklist: ['Named legal entity', 'Product and model', 'Sample identity', 'Test standard', 'Issue and expiry dates', 'Destination market'],
    note: 'Documents published by HAIBUCRAFT are presented with product and company scope notes. No report should be treated as covering every catalog item.',
    links: [['Certificates & Reports', '/v2-preview/certificates/'], ['Quality Control', '/v2-preview/quality-control/'], ['Product Directory', '/v2-preview/products/']]
  },
  {
    slug: 'pre-shipment-inspection-checklist',
    category: 'Quality Control',
    title: 'Pre-Shipment Inspection Checklist for Craft Orders',
    seoTitle: 'Pre-Shipment Inspection Checklist | HAIBUCRAFT',
    description: 'Prepare a pre-shipment inspection checklist for SKU identity, appearance, quantity, packaging, carton marks and document reconciliation.',
    dek: 'A pre-shipment review works best when the acceptance criteria were defined before production rather than invented at the inspection stage.',
    sections: [
      ['Confirm the inspection scope', 'List purchase order, SKU codes, quantities, approved samples, artwork revisions and the lot or cartons available for inspection.'],
      ['Check product identity and appearance', 'Compare code, color direction, dimensions, finish and obvious defects against the approved reference and written criteria.'],
      ['Verify quantity and packaging', 'Review selling-unit count or weight, seal, label, barcode, inner protection, carton quantity and carton marks.'],
      ['Record findings and disposition', 'Use photographs and counts to describe issues. State whether the lot is accepted, requires rework or needs buyer review before shipment.']
    ],
    checklist: ['Purchase order and SKU', 'Approved sample', 'Appearance checks', 'Unit quantity', 'Packaging and barcode', 'Carton totals'],
    note: 'Inspection sampling and acceptance rules should be agreed for the order. Operational inspection does not replace required laboratory testing.',
    links: [['Quality Control', '/v2-preview/quality-control/'], ['Manufacturing', '/v2-preview/manufacturing/'], ['Packaging Checkpoints', '/v2-preview/blog/packaging-quality-checkpoints/']]
  },
  {
    slug: 'how-to-compare-wholesale-craft-suppliers',
    category: 'Supplier Review',
    title: 'How to Compare Wholesale Craft Suppliers',
    seoTitle: 'How to Compare Craft Suppliers | HAIBUCRAFT',
    description: 'Compare craft suppliers using product-code discipline, sample control, packaging capability, document scope and communication quality.',
    dek: 'Useful supplier comparison goes beyond the lowest unit price and looks at how requirements are translated into controlled order steps.',
    sections: [
      ['Compare like-for-like quotations', 'Use the same product code, quantity unit, packing specification, destination and customization scope for every supplier response.'],
      ['Evaluate sample and change control', 'Ask how samples are identified, revisions are recorded and approved differences are carried into production.'],
      ['Review operational evidence', 'Look for real product imagery, facility or workflow evidence, clear quality checkpoints and realistic communication about limitations.'],
      ['Read documents by scope', 'Check the company, product, sample and standard named in each test report, certificate or audit summary rather than counting document logos.']
    ],
    checklist: ['Comparable quotation', 'Product-code clarity', 'Sample revision control', 'Packaging capability', 'Document scope', 'Response quality'],
    note: 'Supplier selection should reflect the specific order risk, destination and product use. No single checklist replaces buyer due diligence.',
    links: [['Manufacturing', '/v2-preview/manufacturing/'], ['Certificates & Reports', '/v2-preview/certificates/'], ['About HAIBUCRAFT', '/v2-preview/about/']]
  },
  {
    slug: 'polymer-clay-slice-buying-guide',
    category: 'Product Guide',
    title: 'Polymer Clay Slice Buying Guide for Wholesale Buyers',
    seoTitle: 'Polymer Clay Slice Buying Guide | HAIBUCRAFT',
    dateModified: '2026-11-09',
    lastReviewed: 'November 9, 2026',
    scopeReview: false,
    inquirySource: 'polymer-liquid-samples',
    inquiryCategory: 'polymer-clay-slices',
    description: 'Specify polymer clay slice theme, dimensions, thickness, color range, mix ratio, pack unit and intended use before requesting a quote.',
    dek: 'A useful polymer-clay-slice inquiry describes both the visual theme and the measurable pack requirements.',
    sections: [
      ['Define theme and intended use', 'State whether the slices are for slime, nail art, resin crafts, shaker fillers or DIY kits because size and pack format may differ.'],
      ['Confirm dimensions and thickness', 'Use an approved sample or written measurement range. Do not rely on a photograph alone to establish scale.'],
      ['Specify color and mix balance', 'For assorted designs, define required themes, excluded colors, target ratios and whether every pack needs the same composition.'],
      ['Distinguish slices from sprinkle mixes', 'For a single motif, confirm slice dimensions and thickness. For bulk polymer clay sprinkles, also define motif and color ratios, excluded designs and whether each bag must contain every component. Net weight does not guarantee a fixed piece count.'],
      ['Choose a packing unit', 'State grams, pieces, bags, jars or sets and include label, barcode, warning and carton requirements where applicable.'],
      ['Buying for a liquid-filled shaker tumbler', 'Tell us whether the pieces will sit in a dry shaker or a liquid-filled wall. For liquid use, describe the exact water-glycerin or water-glue formulation, proportions, wall gap and planned storage conditions. A general shaker-filler application does not establish long-term liquid compatibility.', { id: 'liquid-filled-tumblers', note: 'Liquid compatibility has not been established for the catalog examples below. Request any available SKU-specific evidence and approve samples in your actual formulation before a bulk order.' }],
      ['Agree what the sample trial must check', 'Confirm the selected SKU, component material, measured width and thickness, test liquid, observation period and conditions. Record color bleeding, swelling, softening, clumping and movement in the finished vessel. Discuss any required test method with the supplier; do not infer float or sink behavior from a product photograph.'],
      ['Prepare a separate line for each sample and retail pack', 'List each design code and requested sample weight separately, then describe the retail grams per bag or jar, labels, mix proportions and destination. Ask for sample availability, packing feasibility, charges and shipping as separate quotation items rather than treating the source bulk pack as a sample offer.']
    ],
    checklist: ['Theme and use', 'Dimensions and thickness', 'Color range and mix ratio', 'Dry or liquid-filled application', 'Exact liquid formulation and sample checks', 'Sample weight per design', 'Retail pack unit and destination'],
    workingTable: {
      caption: 'All three references list Polymer Clay and 500 g/bag. Equal bag weight does not mean equal piece count.',
      headings: ['Product reference', 'Listed size', 'Before ordering'],
      rows: [
        ['YX053 Dragon Fruit Polymer Clay Slices', '5 mm reference', 'Confirm width, thickness and current mix.'],
        ['YX124 Large Mixed Fruit Polymer Clay Slices', 'Approx. 20 × 20 × 2 mm', 'Confirm fruit mix and ratios for each pack.'],
        ['YX273 Red Christmas Hat Polymer Clay Slices', '4 × 6 mm reference', 'Confirm thickness and the approved sample.']
      ]
    },
    note: 'The table uses the selected products\' existing catalog source fields. Size references are not a measured fit test. Bag weight does not establish a piece count or MOQ; confirm current specifications, packing, lead time and application testing against the selected SKU and approved sample.',
    links: [['Dragon Fruit Polymer Clay Slices YX053', '/v2-preview/products/polymer-clay-slices/yx053-dragon-fruit-polymer-clay-slices-for-bulk-craft-sourcing-yx053/'], ['Large Mixed Fruit Polymer Clay Slices YX124', '/v2-preview/products/polymer-clay-slices/yx124-large-mixed-fruit-polymer-clay-slices-for-bulk-sourcing-yx124/'], ['Red Christmas Hat Polymer Clay Slices YX273', '/v2-preview/products/polymer-clay-slices/yx273-red-christmas-hat-polymer-clay-slices-for-bulk-craft-selection-yx273/'], ['Candy Round Slices YX043', '/v2-preview/products/polymer-clay-slices/yx043-colorful-candy-round-slices/'], ['Rainbow Cloud Mix YX3194', '/v2-preview/products/polymer-clay-slices/yx3194-rainbow-cloud-polymer-clay-mix-for-bulk-orders/'], ['Sample Approval Checklist', '/v2-preview/blog/sample-approval-checklist/'], ['Polymer Clay Slices', '/v2-preview/products/polymer-clay-slices/'], ['Custom Resin & Polymer Clay Process', '/v2-preview/blog/custom-resin-polymer-clay-development-process/']],
    relatedCollection: {
      heading: 'Compare polymer clay sprinkle mixes by real SKU.',
      body: 'If your brief is specifically for sprinkle-style clay mixes rather than general slices, use the focused collection to compare candy, fruit and seasonal product codes before requesting a quote.',
      label: 'Browse Polymer Clay Sprinkles Wholesale',
      href: '/v2-preview/products/polymer-clay-slices/polymer-clay-sprinkles-wholesale/'
    }
  },
  {
    slug: 'resin-charms-wholesale-buying-guide',
    category: 'Product Guide',
    title: 'Resin Charms Wholesale Buying Guide for B2B Buyers',
    seoTitle: 'Resin Charms Wholesale Buying Guide | HAIBUCRAFT',
    datePublished: '2026-09-13',
    dateModified: '2026-11-28',
    lastReviewed: 'October 19, 2026',
    description: 'Compare wholesale resin charms by product code, visible design, intended application, sample identity, pack unit and custom request before quotation.',
    dek: 'HAIBUCRAFT supplies wholesale resin flatbacks and reviews mixed-SKU orders. For a mixed order, compare the seven catalog references below and send the quantity per SKU, any required mix ratio and the destination. Ask for a packing and sample quotation if every retail bag needs specific designs.',
    sections: [
      ['Start with exact product codes', 'Use the Resin Charms catalog to shortlist the visible designs you need, then include the SKU and product link in the inquiry. For a mixed range, list each code separately instead of describing the whole order only by theme.'],
      ['Compare small and large catalog references', 'For a gummy bear assortment, start with RW002627 Small Colorful Gummy Bear Resin Cabochons and RW00655 Large Transparent Gummy Bear Resin Cabochons, linked below. Treat them as separate SKU choices: confirm the selected size, rear surface and adhesive compatibility with samples against your intended base. State the quantity and packing unit for each code rather than assuming the two formats share one specification.'],
      ['Separate appearance from unverified specifications', 'A product image can help confirm the shown motif, color direction and visible finish, but it does not establish material composition, dimensions, weight, pack count or compliance scope. Request those order-specific details against the selected SKU and sample.'],
      ['Check the back and attachment method', 'For flatback cabochons, request rear-view photos and confirm the bonding surface against your intended base and adhesive through a sample trial. For dimensional or hanging charms, confirm weight, thickness and any hole or loop position. A front image does not establish that a charm is flatback or drilled.'],
      ['Plan the assortment and application', 'State whether the selected charms are intended for slime, decoden, hair accessories, keychains, scrapbooking, DIY kits or another use. If the order needs a mixed pack, define the target ratio and whether every design must appear in each selling unit.'],
      ['Prepare a quotation-ready request', 'Provide SKU list, quantity and unit, destination, packaging requirements, customization request and target arrival date. Review feasibility, final packing, MOQ, lead time and documentation scope in the written quotation before ordering.']
    ],
    workingTable: {
      id: 'flatback-shortlist',
      caption: 'Compare seven resin designs for a mixed wholesale order. Pack counts are catalog references. Confirm the available mix, back shape and MOQ with your sample request.',
      headings: ['SKU and design', 'Listed size', 'Reference pack'],
      rows: [
        [["RW26812 · Christmas candy mix", '/v2-preview/products/resin-charms/rw26812-christmas-candy-resin-flatback-charms/'], 'Approx. 10 mm', '100 pcs/bag'],
        [["RW20809 · Pig and cabbage motifs", '/v2-preview/products/resin-charms/rw20809-pig-cabbage-resin-flatback-charms/'], 'Approx. 18 × 24 mm', '100 pcs/bag'],
        [["RW2041 · Glitter heart and bow mix", '/v2-preview/products/resin-charms/rw2041-glitter-heart-bow-resin-flatbacks-wholesale/'], '5 × 18 × 25 mm', '100 pcs/bag'],
        [["RW001287 · Little cow flatbacks", '/v2-preview/products/resin-charms/rw001287-little-cow-resin-flatbacks-rw001287/'], 'Approx. 25 mm', '100 pcs/bag'],
        [["RW24724 · Textured-center sunflower", '/v2-preview/products/resin-charms/rw24724-25-mm-textured-center-sunflower-resin-cabochons-rw24724/'], '25 mm', '100 pcs/bag'],
        [["RW1917 · Dessert flatback mix", '/v2-preview/products/resin-charms/rw1917-dessert-resin-flatback-mix-in-100-piece-bags/'], '20–30 mm', '100 pcs/bag'],
        [["RW001744 · Red love heart", '/v2-preview/products/resin-charms/rw001744-red-love-heart-resin-flatback-charms/'], '35 mm', '100 pcs/bag'],
      ]
    },
    checklist: ['Resin charm SKU list', 'Reference images or links', 'Intended application', 'Mix ratio and pack unit', 'Packaging request', 'Destination and target date'],
    note: 'Product composition, dimensions, MOQ, lead time, packaging and documentation are confirmed for the selected product code, approved sample and destination market.',
    links: [['Phone Case Resin Charm Sourcing and Samples', '/v2-preview/blog/wholesale-resin-charms-for-phone-cases/'], ['Small Gummy Bear Cabochons RW002627', '/v2-preview/products/resin-charms/rw002627-small-colorful-gummy-bear-resin-cabochons/'], ['Large Gummy Bear Cabochons RW00655', '/v2-preview/products/resin-charms/rw00655-large-transparent-gummy-bear-resin-cabochons/'], ['Resin Charms Catalog', '/v2-preview/products/resin-charms/'], ['Compare Wholesale Craft Suppliers', '/v2-preview/blog/how-to-compare-wholesale-craft-suppliers/'], ['Custom Resin & Polymer Clay Process', '/v2-preview/blog/custom-resin-polymer-clay-development-process/']]
  },
  {
    slug: 'seasonal-craft-assortment-planning',
    category: 'Seasonal Planning',
    title: 'Seasonal Craft Assortment Planning Guide',
    seoTitle: 'Seasonal Craft Assortment Planning | HAIBUCRAFT',
    description: 'Plan seasonal craft assortments by fixing launch date, product codes, samples, artwork, packaging, inspection and shipping milestones.',
    dek: 'Seasonal programs need a reverse timeline that allows decisions to be approved before the selling window becomes the shipping deadline.',
    sections: [
      ['Start from the required arrival date', 'Work backward from the warehouse or retail launch date and include transport, inspection, packing, production, sampling and quotation time.'],
      ['Freeze the assortment early', 'Confirm product codes, quantities, ratios and substitutes. Late assortment changes can affect pricing, packing and document scope.'],
      ['Coordinate artwork and samples', 'Plan time for buyer files, sample production, revision comments and written approval before bulk packaging is ordered.'],
      ['Protect the final shipping window', 'Define inspection, rework decision time, carton documents and booking responsibility. Keep contingency for issues that require buyer approval.']
    ],
    checklist: ['Arrival deadline', 'SKU assortment', 'Sample approval', 'Artwork freeze', 'Inspection window', 'Shipping responsibility'],
    note: 'Lead time is order-specific. A seasonal plan should use confirmed quotation milestones rather than a general website estimate.',
    links: [['Product Directory', '/v2-preview/products/'], ['Mixed-SKU Planning', '/v2-preview/blog/planning-a-mixed-sku-wholesale-order/'], ['Request Quote', '/v2-preview/quote/?source=blog-resource&article=seasonal-planning']]
  },
  {
    slug: 'halloween-slime-charms-wholesale-buying-guide',
    category: 'Seasonal Planning',
    title: 'Halloween Slime Charms Wholesale Buying Guide',
    seoTitle: 'Halloween Slime Charms Wholesale Buying Guide | HAIBUCRAFT',
    datePublished: '2026-09-09',
    dateModified: '2026-09-09',
    lastReviewed: 'September 9, 2026',
    description: 'Plan a Halloween slime charms wholesale assortment by product code, motif balance, pack unit, sample timing and arrival date.',
    dek: 'A focused Halloween slime assortment keeps the seasonal story clear while giving buyers a practical path from sample approval to packed units.',
    sections: [
      ['Start with a slime-only shortlist', 'Use the dedicated Halloween Slime Charms collection to compare real product codes such as SLM10002, SLM10004, SLM10010, SLM10011, SLM10014 and SLM10021. Keep polymer, resin and sequin components in their own category reviews.'],
      ['Set motif and pack ratios', 'State whether each selling unit needs every ghost, skeleton, candy-corn, pumpkin, cat or spider motif. Confirm piece count or net weight and identify any focal-to-filler ratio.'],
      ['Approve samples before artwork', 'Review product photos or physical samples for color, finish, scale and approved substitutions before labels, pouches or cartons are printed.'],
      ['Reverse-plan from the Halloween arrival date', 'Reserve time for quotation, sample comments, artwork approval, production, inspection, packing and transport. MOQ and lead time remain quote-specific.']
    ],
    checklist: ['Halloween product codes', 'Motif ratio and unit', 'Sample approval', 'Packaging artwork', 'Arrival date', 'Destination market'],
    note: 'Halloween availability, MOQ, lead time, substitutions and documentation are confirmed for the selected SKU and destination during quotation.',
    links: [['Halloween Slime Charms', '/v2-preview/products/slime-charms/halloween-slime-charms/'], ['YX421 Candy Corn Slices', '/v2-preview/products/polymer-clay-slices/yx421-wholesale-candy-corn-polymer-clay-slices-for-halloween-slime-nail-art-diy-craft-sprinkles/'], ['Request Seasonal Quote', '/v2-preview/quote/?source=blog-resource&article=halloween-slime-charms-wholesale-buying-guide']]
  },
  {
    slug: 'christmas-slime-charms-wholesale-buying-guide',
    category: 'Seasonal Planning',
    title: 'Christmas Slime Charms Wholesale Buying Guide',
    seoTitle: 'Christmas Slime Charms Wholesale Buying Guide | HAIBUCRAFT',
    datePublished: '2026-09-09',
    dateModified: '2026-09-09',
    lastReviewed: 'September 9, 2026',
    description: 'Plan a Christmas slime charms wholesale assortment with real SKU selection, mix ratios, pack units, sampling and reverse scheduling.',
    dek: 'Christmas programs benefit from an early SKU freeze so Santa, tree, snowflake, peppermint, snowman and gingerbread motifs arrive as one coordinated range.',
    sections: [
      ['Choose the right slime product codes', 'Start with the Christmas Slime Charms collection, including priority SKU SLM26529 alongside SLM10003, SLM10009, SLM10013, SLM10015, SLM10017 and SLM10129.'],
      ['Separate slime from companion materials', 'Use polymer clay slices, resin charms and sequins as separate category decisions. The Holiday theme hub links those material pages without mixing them into the slime-only collection.'],
      ['Define mix, unit and packaging', 'State pieces or grams per selling unit, target ratio by SKU, bag or jar format, label and barcode needs, and whether every design must appear in each pack.'],
      ['Work backward from arrival', 'Plan quotation, samples, artwork freeze, production, inspection, packing and transport from the required warehouse or launch date. Confirm seasonal substitutions in writing.']
    ],
    checklist: ['Christmas product codes', 'Slime-only scope', 'Mix ratio and pack unit', 'Sample and artwork approval', 'Arrival date', 'Destination market'],
    note: 'Christmas availability, MOQ, lead time and documentation are order-specific and must be confirmed against the selected product codes and destination.',
    links: [['Christmas Slime Charms', '/v2-preview/products/slime-charms/christmas-slime-charms/'], ['SLM26529 Product Detail', '/v2-preview/products/slime-charms/slm26529-wholesale-christmas-slime-filler-mix-with-polymer-clay-sprinkles-resin-gingerbread-charms/'], ['Request Seasonal Quote', '/v2-preview/quote/?source=blog-resource&article=christmas-slime-charms-wholesale-buying-guide']]
  },
  {
    slug: 'amazon-fba-craft-supplies-sourcing-checklist',
    category: 'Marketplace Sourcing',
    title: 'Craft Supply Sourcing Checklist for Amazon Sellers',
    seoTitle: 'Amazon FBA Craft Supplies Sourcing Checklist | HAIBUCRAFT',
    datePublished: '2026-09-23',
    dateModified: '2026-09-23',
    lastReviewed: 'September 23, 2026',
    description: 'Plan craft-supply sourcing for Amazon sellers by confirming SKU, pack unit, labels, carton quantity, target marketplace and inbound date before ordering.',
    dek: 'Prepare a quote-ready brief for FBA-bound craft components without assuming any HAIBUCRAFT SKU or pack is already accepted by Amazon.',
    sections: [
      ['Start with exact SKUs and the selling unit', 'List every product code, pieces or grams per selling unit, inner-pack quantity and intended retail pack. Keep slime charms, polymer clay slices and other materials identifiable by SKU. SLM26529 and YX4109 are examples of seasonal products that still require order-specific packing confirmation.'],
      ['Bring the current marketplace label requirements', 'State the Amazon marketplace or site and provide the barcode, label, warning and prep requirements you need applied. HAIBUCRAFT can review packaging feasibility, but the buyer must approve the current marketplace requirements before production.'],
      ['Confirm carton and inbound planning', 'Provide target carton quantity, carton-mark requirements, destination or warehouse instructions and expected inbound date. Carton dimensions and final packout are confirmed after quantity and packaging review.'],
      ['Approve samples before bulk packing', 'Review the selected SKU, packing unit, artwork and label placement on an approved sample or pack reference before bulk production. Reconfirm changes in writing before labels or cartons are finalized.']
    ],
    checklist: ['SKU list and quantity', 'Selling unit and inner pack', 'Amazon marketplace / target market', 'Barcode and label requirements', 'Target arrival or inbound date', 'Carton and private-label requirements'],
    note: 'HAIBUCRAFT is not affiliated with Amazon. FBA and marketplace requirements vary by site, category and order. No HAIBUCRAFT SKU or packaging format should be treated as FBA-compliant or accepted until the buyer confirms the current requirements and the order specification is approved.',
    links: [
      ['Christmas Mini Holiday Add-ons', '/v2-preview/products/slime-charms/christmas-slime-charms/'],
      ['SLM26529 Product Detail', '/v2-preview/products/slime-charms/slm26529-wholesale-christmas-slime-filler-mix-with-polymer-clay-sprinkles-resin-gingerbread-charms/'],
      ['YX4109 Product Detail', '/v2-preview/products/polymer-clay-slices/yx4109-wholesale-500-g-christmas-polymer-clay-slices-with-candy-cane-tree-gingerbread-designs/'],
      ['Private-Label Packaging Brief', '/v2-preview/blog/private-label-packaging-brief/']
    ]
  },
  ...buyingGuides,
  {
    "slug": "resin-cabochons-for-hair-clips",
    "category": "Hair Accessory Supplies",
    "title": "How to Choose Resin Cabochons for Matching Hair Clips",
    "seoTitle": "Resin Cabochons for Hair Clips | HAIBUCRAFT",
    "description": "Check the flat back, hinge clearance and usable pair count before buying resin charms for hair clips. See how a 100-piece mix can yield 49 matching pairs.",
    "summary": "Check the mounting surface and hinge clearance. Use a pair counter to see how many matching sets a mixed bag can supply.",
    "datePublished": "2026-12-20",
    "dateModified": "2026-12-20",
    "standalone": true
  },
  {
    "slug": "how-to-choose-bulk-slime-supplies",
    "category": "Slime Supplies",
    "title": "How to Choose Bulk Slime Supplies for a 200-Jar Run",
    "seoTitle": "How to Choose Bulk Slime Supplies | HAIBUCRAFT",
    "description": "Compare loose clay sprinkles and prepacked slime charms. Use a 200-jar example to check portion weight, count key pieces and approve a packing sample.",
    "summary": "Will one bag cover 200 jars? Check sprinkle weight, charm count and what happens when the scoop runs a little heavy.",
    "datePublished": "2026-12-22",
    "dateModified": "2026-12-22",
    "standalone": true
  },
  {
    "slug": "reliable-wholesale-craft-supplier-china",
    "category": "Supplier Selection",
    "title": "How to Find a Reliable Wholesale Craft Supplier in China",
    "seoTitle": "How to Find a Reliable Wholesale Craft Supplier in China",
    "description": "Use a two-item trial order to evaluate a craft supplier in China. See how HAIBU handles samples, bulk quantities, packing and repeat orders.",
    "summary": "Compare loose and portioned quotes for 300 craft kits. Check motif counts, packing and delivery before ordering another batch.",
    "datePublished": "2027-01-02",
    "dateModified": "2027-01-02",
    "standalone": true
  }
];

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

const processOverview = `<section class="section custom-process-overview" aria-labelledby="process-overview-heading"><div class="container"><div class="section-head"><span class="eyebrow">Custom order process</span><h2 id="process-overview-heading">From the buying brief to a packed order.</h2><p>Resin and polymer clay take different development routes. Both need an approved physical sample before separate bulk terms are agreed.</p></div><figure class="custom-order-flow"><picture><source media="(max-width: 800px)" srcset="/v2-preview/assets/diagrams/haibu-custom-order-flow-mobile.svg"><img src="/v2-preview/assets/diagrams/haibu-custom-order-flow.svg" width="1240" height="440" alt="HAIBU custom order flow: buyer brief, specifications and development terms, separate resin or polymer clay preparation, physical sample and written approval, bulk terms and batch checks, then packing and delivery. Revise and resample when needed."></picture><figcaption>Process illustration. Steps and terms are confirmed for each project.</figcaption></figure><nav class="custom-guide-nav" aria-label="Read the material details"><a href="#resin-route">Resin development</a><a href="#polymer-route">Polymer clay development</a><a href="#sample-approval">Sample approval</a><a href="#packing">Packing requirements</a></nav></div></section>`;

const renderPhotoReferences = (items = []) => items.length ? `<div data-photo-reference-grid aria-labelledby="photo-references-heading"><div><h2 id="photo-references-heading">Compare catalog images for each component</h2><p>Use these catalog references to explain the part you mean. They are separate products, not one assembled kit.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:20px">${items.map(p => `<article style="min-width:0;padding:18px;border:1px solid var(--line);border-radius:16px"><a href="${p.href}"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.sku + ': ' + p.label)}" width="${p.width}" height="${p.height}" loading="lazy" style="display:block;width:100%;height:220px;object-fit:contain"></a><h3><a href="${p.href}">${escapeHtml(p.sku + ' · ' + p.label)}</a></h3><p>${escapeHtml(p.material)} · ${escapeHtml(p.size)}</p><p>Reference pack: ${escapeHtml(p.pack)}</p><p>${escapeHtml(p.note)}</p><a class="btn btn-secondary" data-photo-product-inquiry="${p.sku}" href="${escapeHtml(p.quoteHref)}">Ask about ${p.sku} →</a></article>`).join('')}</div></div></div>` : '';

const renderSectionImage = (image) => image ? `<figure style="margin:18px 0"><img src="${escapeHtml(image.src)}" width="${image.width}" height="${image.height}" alt="${escapeHtml(image.alt)}" loading="lazy" decoding="async" style="display:block;width:min(100%,600px);height:auto"><figcaption style="margin-top:8px;font-size:14px;color:var(--muted)">${escapeHtml(image.caption)}</figcaption></figure>` : '';

const renderSection = ([heading, body, detail], index) => `<section${detail ? ` id="${escapeHtml(detail.id)}"` : ''}><span>${String(index + 1).padStart(2, '0')}</span><div><h2>${escapeHtml(heading)}</h2><p>${detail?.emphasis && body.includes(detail.emphasis) ? escapeHtml(body).replace(escapeHtml(detail.emphasis), '<strong>' + escapeHtml(detail.emphasis) + '</strong>') : escapeHtml(body)}</p>${renderSectionImage(detail?.image)}${detail?.paragraph ? `<p>${escapeHtml(detail.paragraph)}</p>` : ''}${detail?.note ? `<p class="custom-approval-note">${escapeHtml(detail.note)}</p>` : ''}</div></section>`;

const renderProductReferences = article => article.keychainReferences ? `<div data-guide-products="keychain-components" style="margin:28px 0 40px"><h2>Compare four real decoration references</h2><p>Each card opens its own product and inquiry. These are separate components, not an assembled kit.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:20px">${article.keychainReferences.map(p => {
  const params = new URLSearchParams({source:'keychain-components-guide',category:p.category,product_code:p.sku,product:p.productTitle,image:p.image,landing_page:p.href});
  return `<article data-guide-sku="${escapeHtml(p.sku)}" style="min-width:0;padding:18px;border:1px solid var(--line);border-radius:14px;background:#fff"><a href="${escapeHtml(p.href)}"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.sku + ' · ' + p.title)}" width="${p.width}" height="${p.height}" loading="lazy" style="width:100%;height:220px;object-fit:contain"></a><h3><a href="${escapeHtml(p.href)}">${escapeHtml(p.sku + ' · ' + p.title)}</a></h3><dl><dt><strong>Material</strong></dt><dd style="margin:0 0 10px">${escapeHtml(p.material)}</dd><dt><strong>Listed size</strong></dt><dd style="margin:0 0 10px">${escapeHtml(p.size)}</dd><dt><strong>Reference pack</strong></dt><dd style="margin:0 0 10px">${escapeHtml(p.packing)}</dd></dl><p>${escapeHtml(p.note)}</p><a href="${escapeHtml(p.href)}">View ${escapeHtml(p.sku)} details →</a><p><a class="btn btn-primary" data-guide-quote="${escapeHtml(p.sku)}" href="/v2-preview/quote/?${escapeHtml(params.toString())}">Ask about ${escapeHtml(p.sku)}</a></p></article>`;
}).join('')}</div><p style="font-size:14px;color:var(--muted)">Pack references are separate from MOQ. Confirm current quantities, samples, charges and dispatch timing in your quotation.</p></div>` : '';

for (const article of articles) {
  // Standalone guides are authored in the preview tree and share the generated hub and routes.
  if (article.standalone) {
    const source = await readFile(path.join(blogRoot, article.slug, 'index.html'), 'utf8');
    if (!source.includes('<h1 id="buyer-title">' + escapeHtml(article.title) + '</h1>')) {
      throw new Error('Check the standalone guide heading for ' + article.slug);
    }
    continue;
  }
  const previewPath = `/v2-preview/blog/${article.slug}/`;
  const quoteHref = `/v2-preview/quote/?source=${encodeURIComponent(article.inquirySource || 'blog')}&amp;article=${article.slug}&amp;landing_page=${encodeURIComponent(previewPath)}${article.inquiryCategory ? '&amp;category=' + encodeURIComponent(article.inquiryCategory) : ''}${article.inquirySku ? '&amp;product_code=' + encodeURIComponent(article.inquirySku) + '&amp;product=' + encodeURIComponent(article.inquiryName) + '&amp;image=' + encodeURIComponent(article.image.src) : ''}`;
  const video = article.video;
  const player = video ? `<figure class="blog-watch-player"><video width="1280" height="720" controls playsinline preload="none" poster="${new URL(video.thumbnailUrl).pathname}" aria-label="${escapeHtml(video.name)}"><source src="${new URL(video.contentUrl).pathname}" type="video/mp4"><p><a href="${new URL(video.contentUrl).pathname}">Open the ocean phone case video</a>.</p></video><figcaption>0:59 · English narration and on-screen captions · Illustrated demonstration</figcaption></figure>` : '';
  const featuredComponents = video ? `<section class="blog-watch-components" aria-labelledby="watch-components-title"><h2 id="watch-components-title">Find the components in the video</h2><ul>${article.links.slice(0, 3).map(([label, href]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join('')}</ul><p>Confirm the exact designs, backs and colors against your sample.</p><p><a class="btn btn-primary" href="${quoteHref}">Ask for samples by SKU</a></p></section>` : '';
  const sectionImages = article.sections.flatMap(([, , detail]) => detail?.image ? [detail.image] : []);
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    ...(video ? { video: { '@id': video['@id'] } } : {}),
    headline: article.title,
    description: article.description,
    ...(article.image ? { image: `https://www.haibucrafts.com${article.image.src}` } : sectionImages.length ? { image: sectionImages.map(image => `https://www.haibucrafts.com${image.src}`) } : article.productReferences ? { image: article.productReferences.map(p => `https://www.haibucrafts.com${p.image}`) } : {}),
    datePublished: article.datePublished || '2026-08-01',
    dateModified: article.dateModified || '2026-08-06',
    author: {
      '@type': 'Organization',
      name: 'HAIBUCRAFT Buyer Resources',
      url: 'https://www.haibucrafts.com/about/editorial-policy/'
    },
    ...(article.scopeReview === false ? {} : { reviewedBy: {
      '@type': 'Organization',
      name: 'HAIBUCRAFT Product & Quality Coordination',
      url: 'https://www.haibucrafts.com/about/editorial-policy/'
    } }),
    publisher: {
      '@type': 'Organization',
      name: 'HAIBUCRAFT',
      url: 'https://www.haibucrafts.com/'
    },
    mainEntityOfPage: `https://www.haibucrafts.com/blog/${article.slug}/`
  }).replaceAll('<', '\\u003c');
  const html = article.guideBody
    ? renderBuyingGuide(article, quoteHref, structuredData, escapeHtml)
    : `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(article.seoTitle)}</title>
  <meta name="description" content="${escapeHtml(article.description)}">
  <meta name="robots" content="noindex,nofollow">
  <link rel="stylesheet" href="/v2-preview/assets/site-v2.css">
  <link rel="stylesheet" href="/v2-preview/assets/site-v2-fixes.css">
  <link rel="stylesheet" href="/v2-preview/assets/blog-library.css">
  ${article.leadPhoto ? `<style>
  .custom-development-guide .blog-article-hero{background:#f8f6ff;padding:38px 0}
  .custom-development-guide .blog-article-hero .container{max-width:1180px}
  .floral-lead{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);align-items:center;gap:42px}
  .floral-lead figure{margin:0}.floral-lead img{width:100%;height:auto;border-radius:24px}.floral-lead figcaption{margin:10px 0;color:var(--muted);font-size:13px}
  .floral-lead h1{text-wrap:balance}.floral-lead a.btn{margin-top:20px}
  .custom-development-guide .blog-article-body{min-width:0;grid-template-columns:minmax(0,1fr)}.blog-article-body table a{color:var(--brand-dark);font-weight:700;text-decoration:underline}
  .blog-article-body section:last-of-type{background:#f6f4ff;border-radius:16px;padding:24px}
  @media(max-width:780px){.floral-lead{grid-template-columns:minmax(0,1fr);gap:24px}.floral-lead img{max-width:420px;margin:auto}.blog-article-body table :is(td,th){font-size:14px;padding:8px 5px!important;overflow-wrap:anywhere}.custom-development-guide .blog-article-hero{padding:18px 0}.floral-lead .breadcrumbs{font-size:12px}}
  </style>
  ` : ''}<script type="application/ld+json">${structuredData}</script>${video ? `\n  <script type="application/ld+json">${JSON.stringify(video).replaceAll('<', '\\u003c')}</script>` : ''}
</head>
<body data-page="blog-article"${article.processOverview || article.image ? ' class="custom-development-guide"' : ''}>
  <div data-site-header></div>
  <main>
    <section class="blog-article-hero${video ? ' blog-watch-hero' : ''}">
      <div class="container">
        <div class="breadcrumbs"><a href="/v2-preview/">Home</a> / <a href="/v2-preview/blog/">Blog</a> / ${escapeHtml(article.title)}</div>
        ${article.leadPhoto ? '<div class="floral-lead"><div>' : ''}<span class="eyebrow">${escapeHtml(article.category)}</span>
        <h1>${escapeHtml(article.title)}</h1>
        <p>${escapeHtml(article.dek)}</p>${player ? `\n        ${player}` : ''}${article.watchGuide ? `\n        <p><a href="${escapeHtml(article.watchGuide.href)}">${escapeHtml(article.watchGuide.label)} →</a></p>` : ''}
        <div class="blog-article-meta blog-authorship">
          <span>By <a href="/v2-preview/about/editorial-policy/">HAIBUCRAFT Buyer Resources</a></span>
${article.scopeReview === false ? '' : '          <span>Scope reviewed by <a href="/v2-preview/about/editorial-policy/#review">Product &amp; Quality Coordination</a></span>\n'}          <span>${article.scopeReview === false ? 'Updated' : 'Last reviewed'} ${escapeHtml(article.lastReviewed || 'August 6, 2026')}</span>
        </div>
        ${article.leadPhoto ? `<a class="btn btn-primary" href="${escapeHtml(article.links[0][1])}">See the flower mix →</a></div><figure><img fetchpriority="high" src="${escapeHtml(article.image.src)}" width="${article.image.width}" height="${article.image.height}" alt="${escapeHtml(article.image.alt)}"><figcaption>${escapeHtml(article.image.caption)}</figcaption></figure></div>` : ''}<p class="blog-review-note">${article.scopeReview === false ? 'Sourcing guidance for a project-specific discussion. Confirm the applicable steps and terms in writing with HAIBU. See our <a href="/v2-preview/about/editorial-policy/">editorial policy</a>.' : 'Internal sourcing guidance based on catalog, sample, packaging, production and document-review workflows. Review scope is explained in the <a href="/v2-preview/about/editorial-policy/">editorial policy</a>.'}</p>
      </div>
    </section>
${article.processOverview ? `    ${processOverview}\n` : ''}    <section class="section">
      <div class="container blog-article-layout">
        <article class="blog-article-body">${featuredComponents ? `\n          ${featuredComponents}` : ''}
${article.introduction ? `          <p class="custom-guide-intro">${escapeHtml(article.introduction)}</p>\n` : ''}${article.image && !article.leadPhoto ? `          <figure style="margin:0 0 32px"><img src="${escapeHtml(article.image.src)}" width="${article.image.width}" height="${article.image.height}" alt="${escapeHtml(article.image.alt)}" loading="lazy" style="display:block;width:min(100%,520px);height:auto;object-fit:contain;margin:auto"><figcaption style="margin-top:12px;font-size:14px;color:var(--muted)">${escapeHtml(article.image.caption)}</figcaption></figure>\n` : ''}          ${renderPhotoReferences(article.productReferences)}${renderProductReferences(article)}${article.sections.map(renderSection).join('\n          ')}
${article.workingTable ? `          <div style="overflow-x:auto;margin:28px 0"><table${article.workingTable.id ? ` id="${escapeHtml(article.workingTable.id)}"` : ''} style="width:100%;border-collapse:collapse;font-size:15px"><caption style="text-align:left;margin-bottom:12px">${escapeHtml(article.workingTable.caption)}</caption><thead><tr>${article.workingTable.headings.map(heading => `<th scope="col" style="text-align:left;padding:12px;border-bottom:2px solid var(--line)">${escapeHtml(heading)}</th>`).join('')}</tr></thead><tbody>${article.workingTable.rows.map(row => `<tr>${row.map(cell => `<td style="padding:12px;border-bottom:1px solid var(--line);vertical-align:top">${Array.isArray(cell) ? `<a href="${escapeHtml(cell[1])}">${escapeHtml(cell[0])}</a>` : escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>\n` : ''}${article.sources ? `          <p style="font-size:14px">Technical reference: ${article.sources.map(([label, href]) => `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`).join('; ')}.</p>\n` : ''}          <div class="scope-note">${escapeHtml(article.note)}</div>
        </article>
        <aside class="blog-checklist-card">
          <span class="eyebrow">Working Checklist</span>
          <h2>Use this in your inquiry.</h2>
          <ul class="checklist">${article.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
          <a class="btn btn-primary" href="${quoteHref}">${article.inquirySku ? 'Ask about ' + escapeHtml(article.inquirySku) : 'Prepare an Inquiry'}</a>
        </aside>
      </div>
    </section>
    <section class="section alt">
      <div class="container">
        <div class="section-head"><span class="eyebrow">Related Resources</span><h2>Continue the sourcing review.</h2></div>
        <div class="blog-related-grid">
          ${(video ? article.links.slice(3) : article.links).map(([label, href]) => `<a href="${href}"><span>Resource</span><h3>${escapeHtml(label)}</h3><strong>Open resource &rarr;</strong></a>`).join('\n          ')}
        </div>
      </div>
    </section>
${article.relatedCollection ? `  <section class="section alt"><div class="container"><div class="section-head"><span class="eyebrow">Related wholesale collection</span><h2>${escapeHtml(article.relatedCollection.heading)}</h2><p>${escapeHtml(article.relatedCollection.body)}</p></div><div class="actions"><a class="btn btn-primary" href="${article.relatedCollection.href}">${escapeHtml(article.relatedCollection.label)}</a></div></div></section></main>` : '  </main>'}
  <div data-site-footer></div>
  <script src="/v2-preview/assets/components.js"></script>
  <script src="/v2-preview/assets/site-v2.js"></script><script src="/v2-preview/assets/inquiry-experience.js?v=20260929-simple" defer></script>
</body>
</html>
`;
  const directory = path.join(blogRoot, article.slug);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), html, 'utf8');
}

const hub = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Wholesale Craft Supply Buying Guides | HAIBUCRAFT</title>
  <meta name="description" content="Practical B2B guides for craft-product selection, mixed orders, samples, private-label packaging, inspection and document review.">
  <meta name="robots" content="noindex,nofollow">
  <link rel="stylesheet" href="/v2-preview/assets/site-v2.css">
  <link rel="stylesheet" href="/v2-preview/assets/site-v2-fixes.css">
  <link rel="stylesheet" href="/v2-preview/assets/blog-library.css">
</head>
<body data-page="blog">
  <div data-site-header></div>
  <main>
    <section class="page-hero blog-hub-hero">
      <div class="container">
        <div class="breadcrumbs"><a href="/v2-preview/">Home</a> / Blog</div>
        <span class="eyebrow">Buying Guides &amp; OEM Insights</span>
        <h1>Practical sourcing guidance for wholesale craft buyers.</h1>
        <p>${articles.length} working guides covering product definition, mixed orders, samples, packaging, inspection, documents and seasonal planning.</p>
        <div class="actions"><a class="btn btn-primary" href="/v2-preview/products/">Browse Products</a><a class="btn btn-light" href="/v2-preview/quote/?source=blog-directory&amp;landing_page=/v2-preview/blog/">Request Quote</a></div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-head"><span class="eyebrow">Buyer Resource Library</span><h2>${articles.length} guides for a more controlled wholesale project.</h2><p>Start with the decision or checkpoint that matches your current sourcing stage.</p></div>
        <div class="blog-guide-grid">
          ${articles.map((article, index) => `<a class="blog-guide-card" href="/v2-preview/blog/${article.slug}/"><div><span>${String(index + 1).padStart(2, '0')}</span><small>${escapeHtml(article.category)}</small></div><h2>${escapeHtml(article.title)}</h2><p>${escapeHtml(article.standalone ? article.summary : article.description)}</p><strong>Read guide &rarr;</strong></a>`).join('\n          ')}
        </div>
      </div>
    </section>
    <section class="section alt">
      <div class="container split">
        <div><span class="eyebrow">Editorial Principles</span><h2>Useful guidance without unsupported guarantees.</h2><p>Each guide separates operational checks from legal compliance, certification and laboratory testing.</p><ul class="checklist"><li>No universal MOQ or lead-time promises</li><li>No blanket certification statements</li><li>No substitution of inspection for testing</li><li>Product- and market-specific confirmation</li></ul><div class="actions"><a class="btn btn-light" href="/v2-preview/about/editorial-policy/">Read Editorial Policy</a></div></div>
        <div class="card"><h3>Need help translating a concept into an inquiry?</h3><p>Use the Custom Solutions workflow to prepare artwork, specifications, packaging requirements and sample criteria.</p><div class="actions"><a class="btn btn-primary" href="/v2-preview/custom-solutions/">View Custom Solutions</a></div></div>
      </div>
    </section>
  </main>
  <div data-site-footer></div>
  <script src="/v2-preview/assets/components.js"></script>
  <script src="/v2-preview/assets/site-v2.js"></script><script src="/v2-preview/assets/inquiry-experience.js?v=20260929-simple" defer></script>
</body>
</html>
`;
await writeFile(path.join(blogRoot, 'index.html'), hub, 'utf8');

const seoMap = JSON.parse(await readFile(seoMapPath, 'utf8'));
const blogHubRoute = seoMap.routes.find(route => route.productionPath === '/blog/');
if (blogHubRoute) blogHubRoute.lastModified = articles.reduce((latest, article) => article.dateModified > latest ? article.dateModified : latest, '2026-08-06');
const articlePaths = new Set(articles.map((article) => `/v2-preview/blog/${article.slug}/`));
const blogRoutes = articles.map((article) => ({
  previewPath: `/v2-preview/blog/${article.slug}/`,
  productionPath: `/blog/${article.slug}/`,
  title: article.seoTitle,
  description: article.description,
  type: 'article',
  index: true,
  lastModified: article.dateModified || '2026-08-06',
  generatedBlog: true,
  ...(article.video ? { video: article.video } : {})
}));
const baseRoutes = seoMap.routes.filter((route) => !route.generatedBlog && !articlePaths.has(route.previewPath));
const quoteIndex = baseRoutes.findIndex((route) => route.productionPath === '/request-quote/');
baseRoutes.splice(quoteIndex < 0 ? baseRoutes.length : quoteIndex, 0, ...blogRoutes);
seoMap.routes = baseRoutes;
await writeFile(seoMapPath, `${JSON.stringify(seoMap, null, 2)}\n`, 'utf8');

const migrationMap = JSON.parse(await readFile(migrationMapPath, 'utf8'));
const blogPages = articles.map((article) => ({
  source: `v2-preview/blog/${article.slug}/index.html`,
  destination: `blog/${article.slug}/index.html`,
  action: 'create',
  productionPath: `/blog/${article.slug}/`,
  generatedBlog: true
}));
const basePages = migrationMap.pages.filter((page) => !page.generatedBlog && !articlePaths.has(`/v2-preview${page.productionPath}`));
const quotePageIndex = basePages.findIndex((page) => page.productionPath === '/request-quote/');
basePages.splice(quotePageIndex < 0 ? basePages.length : quotePageIndex, 0, ...blogPages);
migrationMap.version = '2026-08-06';
migrationMap.pages = basePages;
if (!migrationMap.sharedAssets.some((item) => item.source === 'v2-preview/assets/blog-library.css')) {
  migrationMap.sharedAssets.push({ source: 'v2-preview/assets/blog-library.css', destination: 'assets/v2/blog-library.css' });
}
await writeFile(migrationMapPath, `${JSON.stringify(migrationMap, null, 2)}\n`, 'utf8');

const sitemapUrls = seoMap.routes.filter((route) => route.index).map((route) => {
  const priority = route.productionPath === '/' ? '1.0' : route.generatedProduct ? '0.8' : route.type === 'article' ? '0.7' : route.productionPath.startsWith('/products/') ? '0.9' : '0.7';
  const changefreq = route.generatedProduct || route.type === 'article' ? 'monthly' : route.productionPath.startsWith('/products') || route.productionPath === '/blog/' ? 'weekly' : 'monthly';
  return `  <url><loc>${seoMap.site.origin}${route.productionPath}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
});
await writeFile(sitemapPath, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`, 'utf8');

console.log(`Generated ${articles.length} buyer guides, the blog hub, SEO routes and production mappings.`);
