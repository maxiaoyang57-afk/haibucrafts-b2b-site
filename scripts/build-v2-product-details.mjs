import { inquiryPageSchema } from '../lib/inquiry-page-schema.js';
import { renderBuyerCardSpecs } from '../lib/buyer-card-specs.js';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const previewRoot = path.join(root, 'v2-preview');
const catalogGeneratedAt = '2026-10-22';
const catalogLastModified = '2026-09-06';
const productsRoot = path.join(previewRoot, 'products');
const seoMapPath = path.join(previewRoot, 'seo-production-map.json');
const migrationMapPath = path.join(previewRoot, 'production-config', 'file-migration-map.json');
const sitemapPath = path.join(previewRoot, 'production-config', 'sitemap.xml');
const catalogPath = path.join(previewRoot, 'assets', 'product-catalog.json');
const issue12BatchPath = path.join(root, 'scripts', 'data', 'issue-12-slime-products.json');
const issue18BatchPath = path.join(root, 'scripts', 'data', 'issue-18-slime-products.json');
const issue29BatchPath = path.join(root, 'scripts', 'data', 'issue-29-polymer-clay-products.json');
const resinSeptemberBatchPath = path.join(root, 'scripts', 'data', 'resin-products-2026-09.json');
const haibuSeptember9BatchPath = path.join(root, 'scripts', 'data', 'haibu-new-products-20260909.json');
const haibuSeptember11BatchPath = path.join(root, 'scripts', 'data', 'haibu-new-products-20260911.json');
const haibuSeptember12BatchPath = path.join(root, 'scripts', 'data', 'haibu-new-products-20260912.json');
const haibuSeptember20BatchPath = path.join(root, 'scripts', 'data', 'haibu-new-products-20260920.json');
const issue12Batch = JSON.parse(await readFile(issue12BatchPath, 'utf8'));
const issue18Batch = JSON.parse(await readFile(issue18BatchPath, 'utf8'));
const issue29Batch = JSON.parse(await readFile(issue29BatchPath, 'utf8'));
const resinSeptemberBatch = JSON.parse(await readFile(resinSeptemberBatchPath, 'utf8'));
const haibuSeptember9Batch = JSON.parse(await readFile(haibuSeptember9BatchPath, 'utf8'));
const haibuSeptember11Batch = JSON.parse(await readFile(haibuSeptember11BatchPath, 'utf8'));
const haibuSeptember12Batch = JSON.parse(await readFile(haibuSeptember12BatchPath, 'utf8'));
const haibuSeptember20Batch = JSON.parse(await readFile(haibuSeptember20BatchPath, 'utf8'));
const haibuOctober12Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261012.json'), 'utf8'));
const haibuOctober13Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261013.json'), 'utf8'));
const haibuOctober13V2Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261013-v2.json'), 'utf8'));
const haibuOctober16Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261016.json'), 'utf8'));
const haibuOctober16Supplement = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261016-supplement.json'), 'utf8'));
const haibuOctober16Evening = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261016-evening.json'), 'utf8'));
const haibuOctober17Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261017.json'), 'utf8'));
const haibuOctober18Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261018.json'), 'utf8'));
const haibuOctober18Supplement = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261018-supplement.json'), 'utf8'));
const haibuOctober18Extension = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261018-extension.json'), 'utf8'));
const haibuOctober18Final = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261018-final.json'), 'utf8'));
const haibuOctober18Night = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261018-night.json'), 'utf8'));
const haibuOctober19Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261019.json'), 'utf8'));
const purchasingBatch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-purchasing-20261002.json'), 'utf8'));
const purchasingBySku = new Map(purchasingBatch.products.map((item) => [item.sku, item]));
const haibuOctober19SupplementBatch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261019-supplement.json'), 'utf8'));
const haibuOctober19FinalBatch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261019-final.json'), 'utf8'));
const haibuOctober19FinalMixBatch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261019-final-mix.json'), 'utf8'));
const haibuOctober19AfternoonBatch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261019-afternoon.json'), 'utf8'));
const haibuOctober20Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261020.json'), 'utf8'));
const haibuOctober20Colors = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261020-colors.json'), 'utf8'));
const haibuOctober21Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261021.json'), 'utf8'));
const haibuOctober21Mix = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261021-mix.json'), 'utf8'));
const haibuOctober22Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261022.json'), 'utf8'));
const haibuOctober22Supplement = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261022-supplement.json'), 'utf8'));
const haibuOctober25Batch = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261025.json'), 'utf8'));
const haibuOctober25Books = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261025-books.json'), 'utf8'));
const haibuOctober25Garden = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261025-garden.json'), 'utf8'));
const haibuOctober26JsonTrial = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261026-json-trial.json'), 'utf8'));
const haibuMonicaOctober26 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261026-monica.json'), 'utf8'));
const monicaOctober27Batch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261027-monica-01.json'), 'utf8'));
const monicaOctober27SecondBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261027-monica-02.json'), 'utf8'));
const monicaOctober27ThirdBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261027-monica-03.json'), 'utf8'));
const monicaOctober28FourthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-04.json'), 'utf8'));
const monicaOctober28FifthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-05.json'), 'utf8'));
const monicaOctober28SixthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-06.json'), 'utf8'));
const monicaOctober28SeventhBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-07.json'), 'utf8'));
const monicaOctober28EighthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-08.json'), 'utf8'));
const monicaOctober28NinthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-09.json'), 'utf8'));
const monicaOctober28TenthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-10.json'), 'utf8'));
const monicaOctober28EleventhBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-11.json'), 'utf8'));
const monicaOctober28TwelfthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-12.json'), 'utf8'));
const monicaOctober28ThirteenthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-13.json'), 'utf8'));
const monicaOctober28FourteenthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-14.json'), 'utf8'));
const monicaOctober28FifteenthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-15.json'), 'utf8'));
const monicaOctober28SixteenthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-16.json'), 'utf8'));
const monicaOctober28SeventeenthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-17.json'), 'utf8'));
const monicaOctober28EighteenthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-18.json'), 'utf8'));
const monicaOctober28NineteenthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-19.json'), 'utf8'));
const monicaOctober28TwentiethBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-20.json'), 'utf8'));
const monicaOctober28TwentyFirstBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-21.json'), 'utf8'));
const monicaOctober28TwentySecondBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-22.json'), 'utf8'));
const monicaOctober28TwentyThirdBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-23.json'), 'utf8'));
const monicaOctober28TwentyFourthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-24.json'), 'utf8'));
const monicaOctober28TwentyFifthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261028-monica-25.json'), 'utf8'));
const monicaOctober29TwentySixthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261029-monica-26.json'), 'utf8'));
const monicaOctober29TwentySeventhBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261029-monica-27.json'), 'utf8'));
const monicaOctober30TwentyEighthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261030-monica-28.json'), 'utf8'));
const monicaOctober30TwentyNinthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261030-monica-29.json'), 'utf8'));
const monicaOctober30ThirtiethBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261030-monica-30.json'), 'utf8'));
const monicaOctober31ThirtyFirstBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261031-monica-31.json'), 'utf8'));
const monicaOctober31ThirtySecondBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261031-monica-32.json'), 'utf8'));
const monicaOctober31ThirtyThirdBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261031-monica-33.json'), 'utf8'));
const monicaOctober31ThirtyFourthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261031-monica-34.json'), 'utf8'));
const monicaOctober31ThirtyFifthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261101-monica-35.json'), 'utf8'));
const monicaNovember2ThirtySixthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261102-monica-36.json'), 'utf8'));
const monicaNovember2ThirtySeventhBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261102-monica-37.json'), 'utf8'));
const verifiedSpecs = JSON.parse(await readFile(path.join(root, 'scripts/data/verified-product-specs-20261104.json'), 'utf8'));
const buyerCardSelection = JSON.parse(await readFile(path.join(root, 'scripts/data/buyer-card-selection.json'), 'utf8'));
const buyerCardBySku = new Map(buyerCardSelection.products.map((item) => [item.sku, item]));
const monicaNovember10ThirtyEighthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261110-monica-38.json'), 'utf8'));
const monicaNovember10ThirtyNinthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261111-monica-39.json'), 'utf8'));
const monicaNovember12FortiethBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261112-monica-40.json'), 'utf8'));
const monicaNovember12FortyFirstBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261112-monica-41.json'), 'utf8'));
const monicaNovember12FortySecondBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261112-monica-42.json'), 'utf8'));
const monicaNovember13FortyThirdBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261113-monica-43.json'), 'utf8'));
const monicaNovember13FortyFourthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261113-monica-44.json'), 'utf8'));
const monicaNovember13FortyFifthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261113-monica-45.json'), 'utf8'));
const monicaNovember13FortySixthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261113-monica-46.json'), 'utf8'));
const monicaNovember13FortySeventhBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261114-monica-47.json'), 'utf8'));
const monicaNovember15FortyEighthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261115-monica-48.json'), 'utf8'));
const monicaNovember15FortyNinthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261115-monica-49.json'), 'utf8'));
const monicaNovember15FiftiethBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261115-monica-50.json'), 'utf8'));
const monicaNovember16FiftyFirstBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261116-monica-51.json'), 'utf8'));
const monicaNovember16FiftySecondBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261116-monica-52.json'), 'utf8'));
const monicaNovember16FiftyThirdBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261116-monica-53.json'), 'utf8'));
const monicaNovember16FiftyFourthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261116-monica-54.json'), 'utf8'));
const monicaNovember16FiftyFifthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261116-monica-55.json'), 'utf8'));
const monicaNovember16FiftySixthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261116-monica-56.json'), 'utf8'));
const monicaNovember16FiftySeventhBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261116-monica-57.json'), 'utf8'));
const monicaNovember16FiftyEighthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261116-monica-58.json'), 'utf8'));
const monicaNovember16FiftyNinthBatch1 = JSON.parse(await readFile(path.join(root, 'scripts/data/haibu-new-products-20261116-monica-59.json'), 'utf8'));
const productBatches = [
  { issue: 12, data: issue12Batch },
  { issue: 18, data: issue18Batch },
  { issue: 29, data: issue29Batch },
  { issue: 'resin-products-2026-09', data: resinSeptemberBatch },
  { issue: 'haibu-new-products-20260909', data: haibuSeptember9Batch },
  { issue: 'haibu-new-products-20260911', data: haibuSeptember11Batch },
  { issue: 'haibu-new-products-20260912', data: haibuSeptember12Batch },
  { issue: 'haibu-new-products-20260920', data: haibuSeptember20Batch },
  { issue: 'haibu-new-products-20261012', data: haibuOctober12Batch },
  { issue: 'haibu-new-products-20261013', data: haibuOctober13Batch },
  { issue: 'haibu-new-products-20261013-v2', data: haibuOctober13V2Batch },
  { issue: 'haibu-new-products-20261016', data: haibuOctober16Batch },
  { issue: 'haibu-new-products-20261016-supplement', data: haibuOctober16Supplement },
  { issue: 'haibu-new-products-20261016-evening', data: haibuOctober16Evening },
  { issue: 'haibu-new-products-20261017', data: haibuOctober17Batch },
  { issue: 'haibu-new-products-20261018', data: haibuOctober18Batch },
  { issue: 'haibu-new-products-20261018-supplement', data: haibuOctober18Supplement },
  { issue: 'haibu-new-products-20261018-extension', data: haibuOctober18Extension },
  { issue: 'haibu-new-products-20261018-final', data: haibuOctober18Final },
  { issue: 'haibu-new-products-20261018-night', data: haibuOctober18Night },
  { issue: 'haibu-new-products-20261019', data: haibuOctober19Batch },
  { issue: 'haibu-new-products-20261019-supplement', data: haibuOctober19SupplementBatch },
  { issue: 'haibu-new-products-20261019-final', data: haibuOctober19FinalBatch },
  { issue: 'haibu-new-products-20261019-final-mix', data: haibuOctober19FinalMixBatch },
  { issue: 'haibu-new-products-20261019-afternoon', data: haibuOctober19AfternoonBatch },
  { issue: 'haibu-new-products-20261020', data: haibuOctober20Batch },
  { issue: 'haibu-new-products-20261020-colors', data: haibuOctober20Colors },
  { issue: 'haibu-new-products-20261021', data: haibuOctober21Batch },
  { issue: 'haibu-new-products-20261021-mix', data: haibuOctober21Mix },
  { issue: 'haibu-new-products-20261022', data: haibuOctober22Batch },
  { issue: 'haibu-new-products-20261022-supplement', data: haibuOctober22Supplement },
  { issue: 'haibu-new-products-20261025', data: haibuOctober25Batch },
  { issue: 'haibu-new-products-20261025-books', data: haibuOctober25Books },
  { issue: 'haibu-new-products-20261025-garden', data: haibuOctober25Garden },
  { issue: 'haibu-new-products-20261026-json-trial', data: haibuOctober26JsonTrial },
  { issue: 'haibu-new-products-20261026-monica', data: haibuMonicaOctober26 },
  { issue: 'haibu-new-products-20261027-monica-01', data: monicaOctober27Batch1 },
  { issue: 'haibu-new-products-20261027-monica-02', data: monicaOctober27SecondBatch1 },
  { issue: 'haibu-new-products-20261027-monica-03', data: monicaOctober27ThirdBatch1 },
  { issue: 'haibu-new-products-20261028-monica-04', data: monicaOctober28FourthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-05', data: monicaOctober28FifthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-06', data: monicaOctober28SixthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-07', data: monicaOctober28SeventhBatch1 },
  { issue: 'haibu-new-products-20261028-monica-08', data: monicaOctober28EighthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-10', data: monicaOctober28TenthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-11', data: monicaOctober28EleventhBatch1 },
  { issue: 'haibu-new-products-20261028-monica-12', data: monicaOctober28TwelfthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-13', data: monicaOctober28ThirteenthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-16', data: monicaOctober28SixteenthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-17', data: monicaOctober28SeventeenthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-18', data: monicaOctober28EighteenthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-19', data: monicaOctober28NineteenthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-20', data: monicaOctober28TwentiethBatch1 },
  { issue: 'haibu-new-products-20261028-monica-21', data: monicaOctober28TwentyFirstBatch1 },
  { issue: 'haibu-new-products-20261028-monica-22', data: monicaOctober28TwentySecondBatch1 },
  { issue: 'haibu-new-products-20261028-monica-23', data: monicaOctober28TwentyThirdBatch1 },
  { issue: 'haibu-new-products-20261028-monica-24', data: monicaOctober28TwentyFourthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-25', data: monicaOctober28TwentyFifthBatch1 },
  { issue: 'haibu-new-products-20261029-monica-26', data: monicaOctober29TwentySixthBatch1 },
  { issue: 'haibu-new-products-20261029-monica-27', data: monicaOctober29TwentySeventhBatch1 },
  { issue: 'haibu-new-products-20261030-monica-28', data: monicaOctober30TwentyEighthBatch1 },
  { issue: 'haibu-new-products-20261030-monica-29', data: monicaOctober30TwentyNinthBatch1 },
  { issue: 'haibu-new-products-20261030-monica-30', data: monicaOctober30ThirtiethBatch1 },
  { issue: 'haibu-new-products-20261031-monica-31', data: monicaOctober31ThirtyFirstBatch1 },
  { issue: 'haibu-new-products-20261031-monica-32', data: monicaOctober31ThirtySecondBatch1 },
  { issue: 'haibu-new-products-20261031-monica-33', data: monicaOctober31ThirtyThirdBatch1 },
  { issue: 'haibu-new-products-20261031-monica-34', data: monicaOctober31ThirtyFourthBatch1 },
  { issue: 'haibu-new-products-20261101-monica-35', data: monicaOctober31ThirtyFifthBatch1 },
  { issue: 'haibu-new-products-20261102-monica-36', data: monicaNovember2ThirtySixthBatch1 },
  { issue: 'haibu-new-products-20261102-monica-37', data: monicaNovember2ThirtySeventhBatch1 },
  { issue: 'haibu-new-products-20261110-monica-38', data: monicaNovember10ThirtyEighthBatch1 },
  { issue: 'haibu-new-products-20261111-monica-39', data: monicaNovember10ThirtyNinthBatch1 },
  { issue: 'haibu-new-products-20261112-monica-40', data: monicaNovember12FortiethBatch1 },
  { issue: 'haibu-new-products-20261112-monica-41', data: monicaNovember12FortyFirstBatch1 },
  { issue: 'haibu-new-products-20261112-monica-42', data: monicaNovember12FortySecondBatch1 },
  { issue: 'haibu-new-products-20261113-monica-43', data: monicaNovember13FortyThirdBatch1 },
  { issue: 'haibu-new-products-20261113-monica-44', data: monicaNovember13FortyFourthBatch1 },
  { issue: 'haibu-new-products-20261113-monica-45', data: monicaNovember13FortyFifthBatch1 },
  { issue: 'haibu-new-products-20261113-monica-46', data: monicaNovember13FortySixthBatch1 },
  { issue: 'haibu-new-products-20261114-monica-47', data: monicaNovember13FortySeventhBatch1 },
  { issue: 'haibu-new-products-20261115-monica-48', data: monicaNovember15FortyEighthBatch1 },
  { issue: 'haibu-new-products-20261115-monica-49', data: monicaNovember15FortyNinthBatch1 },
  { issue: 'haibu-new-products-20261115-monica-50', data: monicaNovember15FiftiethBatch1 },
  { issue: 'haibu-new-products-20261116-monica-51', data: monicaNovember16FiftyFirstBatch1 },
  { issue: 'haibu-new-products-20261116-monica-59', data: monicaNovember16FiftyNinthBatch1 },
  { issue: 'haibu-new-products-20261116-monica-58', data: monicaNovember16FiftyEighthBatch1 },
  { issue: 'haibu-new-products-20261116-monica-57', data: monicaNovember16FiftySeventhBatch1 },
  { issue: 'haibu-new-products-20261116-monica-56', data: monicaNovember16FiftySixthBatch1 },
  { issue: 'haibu-new-products-20261116-monica-55', data: monicaNovember16FiftyFifthBatch1 },
  { issue: 'haibu-new-products-20261116-monica-54', data: monicaNovember16FiftyFourthBatch1 },
  { issue: 'haibu-new-products-20261116-monica-53', data: monicaNovember16FiftyThirdBatch1 },
  { issue: 'haibu-new-products-20261116-monica-52', data: monicaNovember16FiftySecondBatch1 },
  { issue: 'haibu-new-products-20261028-monica-15', data: monicaOctober28FifteenthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-14', data: monicaOctober28FourteenthBatch1 },
  { issue: 'haibu-new-products-20261028-monica-09', data: monicaOctober28NinthBatch1 }
];

for (const { issue, data } of productBatches) {
  const uniqueSkus = new Set(data.products.map((product) => product.sku));
  const expectedSkuCount = data.expectedSkuCount || 9;
  if (uniqueSkus.size !== expectedSkuCount || uniqueSkus.size !== data.products.length) {
    throw new Error(`Issue #${issue} batch must contain exactly ${expectedSkuCount} unique SKUs`);
  }
  for (const product of data.products) {
    if (product.assetKey && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.assetKey)) {
      throw new Error(`Invalid asset key for ${product.sku}`);
    }
    if (product.imageExtensions && (product.imageExtensions.length !== data.publicGalleryCount
      || product.imageExtensions.some((extension) => !['jpg', 'png', 'webp'].includes(extension)))) {
      throw new Error(`Invalid image extensions for ${product.sku}`);
    }
    if (product.galleryLabels.length !== data.publicGalleryCount) {
      throw new Error(`Issue #${issue} gallery for ${product.sku} must contain ${data.publicGalleryCount} public images`);
    }
    const galleryOrder = product.galleryOrder || Array.from({ length: data.publicGalleryCount }, (_, index) => index + 1);
    const validGalleryOrder = galleryOrder.length === data.publicGalleryCount
      && new Set(galleryOrder).size === data.publicGalleryCount
      && galleryOrder.every((position) => Number.isInteger(position) && position >= 1 && position <= data.publicGalleryCount);
    if (!validGalleryOrder) {
      throw new Error(`Issue #${issue} gallery order for ${product.sku} must be a complete permutation of its public images`);
    }
  }
}
const batchRecordsBySku = new Map(productBatches.flatMap(({ issue, data }) => (
  data.products.map((product) => [product.sku, { issue, data, product }])
)));
if (batchRecordsBySku.size !== productBatches.reduce((total, batch) => total + batch.data.products.length, 0)) {
  throw new Error('Product batch SKUs must be unique across releases');
}
const batchRecords = productBatches.flatMap(({ issue, data }) => (
  data.products.map((product) => ({ issue, data, product }))
));

const categories = [
  {
    slug: 'polymer-clay-slices',
    label: 'Polymer Clay Slices',
    productionBase: '/products/polymer-clay-slices-wholesale/',
    uses: 'slime decoration, nail art, shaker fillers, resin crafts and DIY kits',
    material: 'Polymer clay or mixed decorative components; confirm composition against the selected sample.',
    overview: 'Decorative slice mixes for buyers preparing coordinated slime, nail-art, shaker, resin-craft or DIY assortments.'
  },
  {
    slug: 'slime-charms',
    label: 'Slime Charms',
    productionBase: '/products/slime-charms-wholesale/',
    uses: 'slime decoration, sensory kits, DIY craft boxes and retail assortments',
    material: 'Resin, plastic, polymer clay or mixed decorative components depending on the selected SKU.',
    overview: 'Theme-led decorative add-ins for slime brands, retailers, importers, DIY kit programs and private-label assortments.'
  },
  {
    slug: 'resin-charms',
    label: 'Resin Charms',
    productionBase: '/products/resin-charms-for-slime/',
    uses: 'slime add-ins, decoden, phone-case decoration, DIY kits and resin crafts',
    material: 'Resin or mixed flatback components; confirm finish, dimensions and backing style against the selected sample.',
    overview: 'Glossy, flatback and novelty decorative pieces for slime, decoden, phone-case, DIY and mixed craft programs.'
  },
  {
    slug: 'sequins-glitter-confetti',
    label: 'Sequins & Confetti',
    productionBase: '/products/sequins-glitter-confetti/',
    uses: 'slime, nail art, shaker fillers, resin crafts and seasonal DIY projects',
    material: 'Decorative film or mixed components depending on shape, color and finish; confirm against the selected sample.',
    overview: 'Shaped sequins, glitter and confetti for color-led slime, shaker, nail-art, resin-craft and seasonal programs.'
  },
  {"slug": "keychain", "label": "Keychains & Components", "productionBase": "/products/keychain/", "uses": "decorative DIY projects, selection and packing", "material": "Confirm the material stated for the selected SKU.", "overview": "Compare key rings, chains, clasps and resin keychains by SKU for bulk selection and packing."},
  {"slug": "decorative-craft-accessories", "label": "Decorative Craft Accessories", "productionBase": "/products/decorative-craft-accessories/", "uses": "decorative DIY projects, selection and packing", "material": "Confirm the material stated for the selected SKU.", "overview": "Compare plastic plant sprigs and decorative craft components by material, size and reference packing."}
];

const decodeHtml = (value) => value
  .replaceAll('&amp;', '&')
  .replaceAll('&#39;', "'")
  .replaceAll('&quot;', '"');

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

const slugify = (value) => value
  .toLowerCase()
  .replace(/['’]/g, '')
  .replace(/&/g, ' and ')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')
  .replace(/-{2,}/g, '-');

const clip = (value, max) => {
  if (value.length <= max) return value;
  const clipped = value.slice(0, max + 1).replace(/\s+\S*$/, '').trim();
  return clipped || value.slice(0, max).trim();
};

const seoTitle = ({ title, sku, customMetaTitle }) => {
  if (customMetaTitle) return customMetaTitle;
  const normalized = title.replaceAll('&', 'and');
  const suffix = ` ${sku} | HAIBUCRAFT`;
  return `${clip(normalized, 65 - suffix.length)}${suffix}`;
};

const metaDescription = (product) => clip(
  `${product.title.replaceAll('&', 'and')} (${product.sku}) is listed in the HAIBUCRAFT ${product.categoryLabel.toLowerCase().replaceAll('&', 'and')} catalog for ${product.uses}. Confirm material, size, MOQ, packing and testing scope before ordering.`,
  165
);

const batchAssetKey = (product) => product.assetKey || product.sku.toLowerCase();
const batchDetailSlug = (product) => `${batchAssetKey(product)}-${slugify(product.title).replaceAll('-and-', '-')}`;

const batchImage = (record, position) => (
  `/assets/images/products/${record.product.assetDirectory || record.data.assetDirectory || 'batch-2026-08'}/${batchAssetKey(record.product)}/${record.product.imagePrefix}-${String(position).padStart(2, '0')}.${record.product.imageExtensions?.[position - 1] || record.data.imageExtension || 'webp'}`
);

const batchGalleryOrder = (record) => (
  record.product.galleryOrder
  || Array.from({ length: record.data.publicGalleryCount }, (_, index) => index + 1)
);

const batchFilter = (product) => {
  if (product.type === 'Ocean') return 'ocean';
  if (product.type === 'Cute Animals') return 'character';
  if (product.type === 'Floral') return 'fantasy';
  if (product.type === 'Food' || product.type === 'Food & Drink') return 'sweet';
  return slugify(product.type);
};

const batchCard = (record) => {
  const { data, product } = record;
  const categorySlug = product.categorySlug || data.categorySlug || 'slime-charms';
  const detailSlug = batchDetailSlug(product);
  const previewPath = `/v2-preview/products/${categorySlug}/${detailSlug}/`;
  const image = batchImage(record, batchGalleryOrder(record)[0]);
  const quoteParams = new URLSearchParams({
    source: 'product',
    category: categorySlug,
    product_code: product.sku,
    product: product.title,
    image,
    landing_page: previewPath
  });
  const quoteHref = `/v2-preview/quote/?${quoteParams.toString().replaceAll('&', '&amp;')}`;
  const imageSize = product.imageDimensions?.[batchGalleryOrder(record)[0] - 1] || { width: 1000, height: 1000 };
  const imageStyle = product.preserveImageRatio ? ' style="object-fit:contain"' : '';
  const tags = `${product.sku} ${product.title.replaceAll('&', 'and')} wholesale`.toLowerCase();
  const alt = `${product.title.replaceAll('&', 'and')} assortment, product code ${product.sku}`;

  const batchFacts = product.factsUpdatedAt === "2026-11-10" ? `<p class="batch38-card-facts">${escapeHtml(product.material)} · ${escapeHtml(product.dimensions)}<br>Reference pack: ${escapeHtml(product.sourcePacking)}</p>` : "";
  return `<article class="product-card-v2" data-product-card data-category="${batchFilter(product)}" data-tags="${escapeHtml(tags)}"><img src="${image}" width="${imageSize.width}" height="${imageSize.height}"${imageStyle} loading="lazy" decoding="async" alt="${escapeHtml(alt)}"><div class="product-card-body"><div class="product-card-top"><span class="sku-badge">${product.sku}</span><span class="product-type">${escapeHtml(product.type)}</span></div><h3>${escapeHtml(product.title)}</h3>${batchFacts}<div class="product-card-actions"><a class="btn btn-light product-detail-link" href="${previewPath}">View Details</a><a class="btn btn-primary get-quote" href="${quoteHref}">Get Quote</a></div></div></article>`;
};

const closingDivStart = (html, openingDivStart) => {
  const divToken = /<div\b[^>]*>|<\/div>/gi;
  divToken.lastIndex = openingDivStart;
  let depth = 0;
  for (const match of html.matchAll(divToken)) {
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return match.index;
  }
  return -1;
};

const categoryHtml = new Map();
const products = [];

for (const category of categories) {
  const file = path.join(productsRoot, category.slug, 'index.html');
  let html = await readFile(file, 'utf8');
  const categoryBatchRecords = batchRecords.filter((record) => (
    (record.product.categorySlug || record.data.categorySlug || 'slime-charms') === category.slug
  ));
  if (categoryBatchRecords.length) {
    const currentBatchSkus = new Set(categoryBatchRecords
      .filter(({ issue }) => issue === 'haibu-new-products-20260909')
      .map(({ product }) => product.sku));
    html = html.replace(
      /<article class="product-card-v2"[^>]*>[\s\S]*?<\/article>/g,
      (article) => {
        const sku = decodeHtml(article.match(/<span class="sku-badge">([^<]+)<\/span>/)?.[1]?.trim() || '');
        return currentBatchSkus.has(sku) ? '' : article;
      }
    );
    const missingCards = categoryBatchRecords
      .filter(({ product }) => !html.includes(`<span class="sku-badge">${product.sku}</span>`))
      .map(batchCard)
      .join('');
    if (missingCards) {
      const gridStart = html.indexOf('<div class="product-grid-v2">');
      const gridClose = closingDivStart(html, gridStart);
      if (gridStart < 0 || gridClose < 0) throw new Error(`Could not locate the ${category.slug} product-grid insertion point`);
      html = `${html.slice(0, gridClose)}${missingCards}${html.slice(gridClose)}`;
    }
    html = html.replace(
      /<article class="product-card-v2"[^>]*>[\s\S]*?<\/article>/g,
      (article) => {
        const sku = decodeHtml(article.match(/<span class="sku-badge">([^<]+)<\/span>/)?.[1]?.trim() || '');
        const record = batchRecordsBySku.get(sku);
        return record && (record.product.categorySlug || record.data.categorySlug || 'slime-charms') === category.slug
          ? batchCard(record)
          : article;
      }
    );
  }
  const frontSkus = new Set(categoryBatchRecords.filter(({ data, product }) => data.prependProducts && !product.preserveCatalogOrder).map(({ product }) => product.sku));
  if (frontSkus.size) {
    const front = [];
    html = html.replace(/<article class="product-card-v2"[^>]*>[\s\S]*?<\/article>/g, (article) => {
      const sku = decodeHtml(article.match(/<span class="sku-badge">([^<]+)<\/span>/)?.[1]?.trim() || '');
      if (!frontSkus.has(sku)) return article;
      front.push({ article, date: batchRecordsBySku.get(sku).data.lastModified || '' });
      return '';
    });
    front.sort((a, b) => b.date.localeCompare(a.date));
    html = html.replace('<div class="product-grid-v2">', '<div class="product-grid-v2">' + front.map((item) => item.article).join(''));
  }
  categoryHtml.set(category.slug, { file, html });

  const cards = [...html.matchAll(/<article class="product-card-v2"([^>]*)>([\s\S]*?)<\/article>/g)];
  for (const card of cards) {
    const attributes = card[1];
    const block = card[0];
    const sku = decodeHtml(block.match(/<span class="sku-badge">([^<]+)<\/span>/)?.[1]?.trim() || '');
    const title = decodeHtml(block.match(/<h3>([^<]+)<\/h3>/)?.[1]?.trim() || '');
    const imageTag = block.match(/<img\b[^>]*>/i)?.[0] || '';
    const image = imageTag.match(/src="([^"]+)"/)?.[1] || '';
    const alt = decodeHtml(imageTag.match(/alt="([^"]*)"/)?.[1]?.trim() || title);
    const type = decodeHtml(block.match(/<span class="product-type">([^<]+)<\/span>/)?.[1]?.trim() || 'Mixed');
    const quoteTag = block.match(/<a class="btn btn-primary get-quote"[\s\S]*?<\/a>/)?.[0] || '';
    const quoteHref = quoteTag.match(/href="([^"]+)"/)?.[1] || '';
    const style = decodeHtml(attributes.match(/data-category="([^"]+)"/)?.[1] || type);

    if (!sku || !title || !image || !quoteHref) {
      throw new Error(`Incomplete product card in ${category.slug}: ${sku || title || '(unknown)'}`);
    }

    const batchRecord = batchRecordsBySku.get(sku);
    const batchProduct = batchRecord?.product;
    if (batchProduct && (batchProduct.title !== title || batchProduct.type !== type)) {
      throw new Error(`Issue #${batchRecord.issue} card data does not match the approved product record for ${sku}`);
    }
    // Retain YX048's established URL after the owner-confirmed strawberry copy correction.
    const detailSlug = sku === 'YX048' ? 'yx048-pink-candy-and-ceramic-dish-mix' : batchProduct ? batchDetailSlug(batchProduct) : `${slugify(sku)}-${slugify(title)}`;
    const previewPath = `/v2-preview/products/${category.slug}/${detailSlug}/`;
    const productionPath = `${category.productionBase}${detailSlug}/`;
    const gallery = batchProduct
      ? batchGalleryOrder(batchRecord).map((sourcePosition) => ({
        src: batchImage(batchRecord, sourcePosition),
        ...(batchProduct.imageDimensions?.[sourcePosition - 1] || {}),
        alt: `${batchProduct.title} ${batchProduct.galleryLabels[sourcePosition - 1]}, product code ${batchProduct.sku}`
      }))
      : [];
    products.push({
      sku,
      title,
      image,
      alt,
      type,
      style,
      detailSlug,
      previewPath,
      productionPath,
      categorySlug: category.slug,
      categoryLabel: category.label,
      categoryProductionBase: category.productionBase,
      uses: category.uses,
      material: sku === 'YX048' ? 'Polymer clay' : batchProduct ? (batchProduct.material || batchRecord.data.material) : category.material,
      overview: sku === 'YX048' ? 'Pink strawberry-shaped polymer clay slices for fruit-themed nail art, slime decorations and DIY crafts.' : batchProduct?.description || category.overview,
      customMetaTitle: batchProduct?.metaTitle || null,
      customMetaDescription: batchProduct?.metaDescription || null,
      gallery,
      preserveImageRatio: Boolean(batchProduct?.preserveImageRatio),
      structuredSpecifications: Boolean(batchProduct?.structuredSpecifications),
      verifiedStructuredSpecifications: batchProduct?.verifiedStructuredSpecifications ?? null,
      holeDescription: batchProduct?.holeDescription || null,
      packingOptions: batchProduct ? batchRecord.data.packingOptions : [],
      galleryNote: batchProduct?.galleryNote || batchRecord?.data.galleryNote || null,
      structuredDataImageMode: batchProduct?.structuredDataImageMode || batchRecord?.data.structuredDataImageMode || 'gallery',
      buyerHeading: batchProduct?.buyerHeading || null,
      buyerCopy: batchProduct?.buyerCopy || null,
      applications: batchProduct?.applications || [],
      relatedSkus: batchProduct?.relatedSkus || [],
      dimensions: batchProduct?.dimensions || null,
      sourcePacking: batchProduct?.sourcePacking || null,
      approvedListing: (batchProduct?.preserveApprovedContent ?? batchRecord?.data.preserveApprovedContent) ? {
        originalTitle: batchProduct.originalTitle,
        seasonalTheme: batchProduct.seasonalTheme,
        keySellingPoints: batchProduct.keySellingPoints,
        detailedDescription: batchProduct.detailedDescription,
        specificationLines: batchProduct.specificationLines,
        customizationOptions: batchProduct.customizationOptions,
        recommendedApplications: batchProduct.recommendedApplications,
        packagingMoq: batchProduct.packagingMoq,
        seoKeywords: batchProduct.seoKeywords,
        publishingCheck: batchProduct.publishingCheck
      } : null,
      mediaLabel: batchProduct?.mediaLabel || (['haibu-new-products-20260912', 'haibu-new-products-20260920'].includes(batchRecord?.issue) ? 'Product image reference' : 'Actual product photo'),
      lastModified: batchProduct?.factsUpdatedAt || batchRecord?.data.lastModified || catalogLastModified,
      batchProduct: Boolean(batchProduct),
      batchIssue: batchRecord?.issue || null
    });
  }
}

const skuSet = new Set(products.map((product) => product.sku));
const previewPathSet = new Set(products.map((product) => product.previewPath));
if (skuSet.size !== products.length || previewPathSet.size !== products.length) {
  throw new Error('Product SKUs or generated detail paths are not unique');
}
for (const product of products) {
  const purchasing = purchasingBySku.get(product.sku);
  if (!purchasing) continue;
  product.purchasing = purchasing;
  const imageDescriptions = {
    SLM26529: 'Christmas polymer clay sprinkles and resin gingerbread charm mix',
    SLM10009: 'Christmas snowflake and Santa themed slime decoration mix',
    SLM10014: 'Halloween pumpkin and cat themed slime decoration mix',
    SLM10001: 'Mermaid and ocean themed slime decoration mix',
    SLM10012: 'Sweet berry and candy themed slime decoration components',
    SLM10008: 'Pastel flower themed slime decoration mix',
    SLM10123: 'Peach polymer clay slices for slime decoration'
  };
  if (imageDescriptions[product.sku]) product.alt = `${imageDescriptions[product.sku]}, product code ${product.sku}`;
  const labels = batchRecordsBySku.get(product.sku)?.product.galleryLabels || [];
  product.gallery = product.gallery.map((item, index) => ({
    ...item,
    alt: `${product.alt}, ${labels[batchGalleryOrder(batchRecordsBySku.get(product.sku))[index] - 1] || `product view ${index + 1}`}`
  }));
  product.overview = purchasing.overview;
  product.dimensions = purchasing.dimensions;
  product.packingOptions = purchasing.packWeightsGrams.map((grams) => `${grams} g/bag`);
  product.sourcePacking = purchasing.buyerComparison ? purchasing.packingUnit || null : null;
  product.lastModified = purchasing.buyerComparison ? purchasing.reviewedOn || purchasingBatch.reviewedOn : purchasingBatch.reviewedOn;
  if (product.approvedListing && purchasing.buyerComparison) {
    const packingUnit = purchasing.packingUnit || (product.packingOptions.length ? product.packingOptions.join(', ') : 'Confirm by quotation');
    const asSentence = (value) => /[.!?]$/.test(value) ? value : `${value}.`;
    product.approvedListing.packagingMoq = `Packing unit: ${packingUnit}. ${asSentence(purchasing.moq)} Sample time: ${asSentence(purchasing.sampleTime)} Lead time: ${asSentence(purchasing.dispatchLeadTime)}`;
  } else if (product.approvedListing) {
    product.approvedListing.packagingMoq = `Packaging: ${product.packingOptions.length ? product.packingOptions.join(', ') : 'Confirm by quotation'}. ${purchasing.moq} Dispatch lead time: ${purchasing.dispatchLeadTime}`;
  }
}
for (const [sku, fields] of Object.entries(verifiedSpecs.products)) {
  const product = products.find(item => item.sku === sku);
  if (!product || product.approvedListing) throw new Error(`Invalid legacy specification reference: ${sku}`);
  if (product.lastModified > verifiedSpecs.reviewedOn) continue;
  Object.assign(product, fields);
  product.lastModified = verifiedSpecs.reviewedOn;
}
if (purchasingBySku.size !== purchasingBatch.products.length || purchasingBatch.products.some((item) => !skuSet.has(item.sku))) throw new Error('Purchasing updates must match unique existing SKUs');
const productsBySku = new Map(products.map((product) => [product.sku, product]));
const buyerCardCategories = ['slime-charms', 'polymer-clay-slices', 'resin-charms', 'sequins-glitter-confetti'];
if (
  buyerCardBySku.size !== buyerCardSelection.products.length ||
  buyerCardCategories.some((slug) => buyerCardSelection.products.filter((item) => item.category === slug).length !== 20) ||
  buyerCardSelection.products.some((item) => !buyerCardCategories.includes(item.category) || productsBySku.get(item.sku)?.categorySlug !== item.category)
) {
  throw new Error('Buyer card selection must reference 20 unique existing products per active category');
}
const categoryCounts = new Map(categories.map((category) => [
  category.slug,
  products.filter((product) => product.categorySlug === category.slug).length
]));

const replaceRequired = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`Could not update ${label}`);
  return html.replace(pattern, replacement);
};

const syncDirectoryCounts = async () => {
  const homePath = path.join(previewRoot, 'index.html');
  let homeHtml = await readFile(homePath, 'utf8');
  homeHtml = replaceRequired(
    homeHtml,
    /<span>\d+ cataloged products<\/span>/,
    `<span>${products.filter(p => !['keychain', 'decorative-craft-accessories'].includes(p.categorySlug)).length} cataloged products</span>`,
    'homepage catalog summary'
  );
  homeHtml = replaceRequired(
    homeHtml,
    /(<div class="metric"><b>)\d+(<\/b><span>Cataloged wholesale products<\/span><\/div>)/,
    `$1${products.filter(p => !['keychain', 'decorative-craft-accessories'].includes(p.categorySlug)).length}$2`,
    'homepage catalog metric'
  );
  for (const category of categories.filter(c => !['keychain', 'decorative-craft-accessories'].includes(c.slug))) {
    const count = categoryCounts.get(category.slug);
    const pattern = new RegExp(`(<a class="category-visual-card" href="/v2-preview/products/${category.slug}/">[\\s\\S]*?<div class="category-copy"><span class="eyebrow">)\\d+( products</span>)`);
    homeHtml = replaceRequired(homeHtml, pattern, `$1${count}$2`, `homepage ${category.slug} count`);
  }
  await writeFile(homePath, homeHtml, 'utf8');

  const directoryPath = path.join(productsRoot, 'index.html');
  let directoryHtml = await readFile(directoryPath, 'utf8');
  directoryHtml = replaceRequired(
    directoryHtml,
    /Browse \d+ published products/,
    `Browse ${products.filter(p => !['keychain', 'decorative-craft-accessories'].includes(p.categorySlug)).length} published products`,
    'products-directory summary'
  );
  directoryHtml = replaceRequired(
    directoryHtml,
    /(<div class="evidence-item"><b>)\d+(<\/b><span>Published products<\/span><\/div>)/,
    `$1${products.filter(p => !['keychain', 'decorative-craft-accessories'].includes(p.categorySlug)).length}$2`,
    'products-directory metric'
  );
  for (const category of categories.filter(c => !['keychain', 'decorative-craft-accessories'].includes(c.slug))) {
    const count = categoryCounts.get(category.slug);
    const pattern = new RegExp(`(<a class="product-family-card" href="/v2-preview/products/${category.slug}/">[\\s\\S]*?<div class="product-family-media">[\\s\\S]*?<span>)\\d+( Products</span>)`);
    directoryHtml = replaceRequired(directoryHtml, pattern, `$1${count}$2`, `products-directory ${category.slug} count`);
  }
  await writeFile(directoryPath, directoryHtml, 'utf8');
};

const orderingQuestions = {
  "YX4138": {
    "reviewedOn": "2026-12-20",
    "question": "How much strawberry sprinkle mix should I request for 200 slime kits?",
    "selection": "At 5 g per kit, 200 portions use 1,000 g before filling loss. That matches two 500 g reference bags of YX4138 by weight. Ask for separate prices for loose mix and 200 sealed 5 g portions, subject to packing approval.",
    "sampleQuestion": "Will every portion show a strawberry?",
    "sampleAnswer": "The mix includes strawberry slices and pink and clear pieces. Weigh several trial portions and count visible strawberries in each. If every kit needs a strawberry, ask about sorting and confirm the largest piece and the materials of the accents.",
    "deliveryQuestion": "What should a US kit-packing quote cover?",
    "delivery": "Give your ZIP code and kit assembly date. Ask for the minimum order, sample timing, sealing charge, dispatch date and transit estimate for each format.",
    "country": "United States"
  },
  "YX3318": {
    "reviewedOn": "2026-12-20",
    "question": "How do I split a bulk candy corn mix across two fall craft projects?",
    "selection": "For 100 dry shaker kits at 2 g each and 60 slime kits at 5 g each, plan for 200 g plus 300 g. This uses the full 500 g reference pack of YX3318 before sampling or filling loss. Allow extra for your trial run.",
    "sampleQuestion": "Will the same mix work in both kits?",
    "sampleAnswer": "Check the widest candy corn piece against the shaker opening and confirm thickness against the cavity depth. Weigh a separate slime portion to check how many motifs remain visible. The mix ratio and dimensions need confirmation.",
    "deliveryQuestion": "Can I get one US shipment with two portion sizes?",
    "delivery": "List the two pouch counts and net weights separately. Include the ZIP code and fall launch date. Request minimums, labeling costs and a packing schedule for each size before choosing a ship date.",
    "country": "United States"
  },
  "YX693": {
    "reviewedOn": "2026-12-20",
    "question": "How much pink strawberry clay do I need for a mixed fruit kit?",
    "selection": "If a 5 g sachet contains 2 g of YX693 and 3 g of other fruit designs, 200 kits need 400 g of strawberries and 600 g of the other designs. A 500 g reference bag of YX693 leaves 100 g before any loss.",
    "sampleQuestion": "How do I keep the strawberry design visible?",
    "sampleAnswer": "Try the 5 mm pink slices against your actual slime color. Compare a weighed portion placed on top with the same weight folded into the base. Use the preferred sample to specify a topping or a separate pouch.",
    "deliveryQuestion": "How should I request the strawberry portion for US delivery?",
    "delivery": "State whether you want loose strawberry slices or a prepared blend. Send the other product codes, weight by design, ZIP code and packing deadline. Ask for minimums and dispatch timing for each option.",
    "country": "United States"
  },
  "YX3392": {
    "reviewedOn": "2026-12-20",
    "question": "Can I divide lime slices among three different slime batches?",
    "selection": "For 60, 75 and 90 jars at 2 g of YX3392 per jar, allocate 120 g, 150 g and 180 g. The 450 g total leaves 50 g from a 500 g reference bag before handling loss.",
    "sampleQuestion": "How can I approve the green lime pattern across batches?",
    "sampleAnswer": "Check the white radial detail on the 5 mm slices against each base color. Keep a labeled sample from each batch so the team can compare appearance at the same fill weight.",
    "deliveryQuestion": "How do I quote three labeled lots for a US workshop?",
    "delivery": "Give the three weights, lot labels, delivery ZIP code and first workshop date. Ask whether separate weighing is available and compare the minimum order, fees and dispatch timing with a loose bag.",
    "country": "United States"
  },
  "YX241": {
    "reviewedOn": "2026-12-20",
    "question": "Can I specify equal background colors for daisy sprinkle packs?",
    "selection": "YX241 has white daisies on colored discs. A 500 g reference bag describes total weight. For four equal color groups in 400 g of material, request 100 g per agreed background color and confirm whether sorting is possible.",
    "sampleQuestion": "How do I check a daisy assortment before ordering?",
    "sampleAnswer": "Ask for a sample of the 5 mm discs laid out by background color. Review the yellow centers and white petals through the intended pouch. Agree whether color balance is assessed by weight or by piece count.",
    "deliveryQuestion": "What should I compare for a US craft assortment?",
    "delivery": "Request the available mix and a color-sorted quote for the same total weight. Include your ZIP code and assembly date. Check minimums per color, sorting fees and time to dispatch.",
    "country": "United States"
  },
  "YX219": {
    "reviewedOn": "2026-12-20",
    "question": "How do I size a watermelon refill for two jar sizes?",
    "selection": "For 80 small jars at 2 g and 80 large jars at 4 g, plan for 160 g and 320 g of YX219. The 480 g total leaves 20 g from a 500 g reference bag before loss. Weigh the first few fills to check the allowance.",
    "sampleQuestion": "Will the wedge fit a narrow refill pouch?",
    "sampleAnswer": "The pink watermelon slices are listed at 5 × 6 mm. Test a few wedges together through the actual filling funnel and check the seal area for trapped pieces. Confirm thickness separately.",
    "deliveryQuestion": "How do I price two refill formats for a US store?",
    "delivery": "Send the two pouch counts, fill weights and label files for review with a ZIP code and required arrival date. Ask for minimums, packing time and freight for each format.",
    "country": "United States"
  },
  "YX251": {
    "reviewedOn": "2026-12-20",
    "question": "How much cloud mix goes into a two-pouch craft kit?",
    "selection": "Two 1 g cloud pouches per kit require 400 pouches for 200 kits. The net requirement is 400 g of YX251, leaving 100 g from a 500 g reference bag before loss. Ask whether this small fill weight is available.",
    "sampleQuestion": "Can I pair clouds by color?",
    "sampleAnswer": "The mixed-color clouds measure 1 × 3 × 5 mm. Empty both trial pouches side by side. If a matching pair matters, specify the two colors and ask about sorting. Equal weights alone cannot guarantee a color match.",
    "deliveryQuestion": "What does a US quote for paired pouches need?",
    "delivery": "List the kit count and the total pouch count separately. Supply the pairing rule, ZIP code and assembly date. Request the minimum run, sample timing and dispatch estimate for paired and loose options.",
    "country": "United States"
  },
  "YX247": {
    "reviewedOn": "2026-12-20",
    "question": "Should I order 5 mm or 10 mm envelopes for shaker cards?",
    "selection": "YX247 lists two size options. Request a separate sample of each and check the opening, frame and viewing window. A 500 g reference bag does not establish a split between sizes. Specify your preferred size on each quote line.",
    "sampleQuestion": "How do I estimate the weight after choosing a size?",
    "sampleAnswer": "Weigh the envelope slices used in ten approved cards and divide by ten. If they weigh 15 g in total, 200 cards need about 300 g before loss. Repeat the test if you switch sizes.",
    "deliveryQuestion": "How should I compare both sizes for US delivery?",
    "delivery": "Ask for separate minimums, sample availability and dispatch estimates for each size. Include the card assembly deadline and ZIP code so you can compare delivered cost per finished card.",
    "country": "United States"
  },
  "YX130": {
    "reviewedOn": "2026-12-20",
    "question": "How can I measure tiny sesame-shaped clay decorations for a kit run?",
    "selection": "Weigh a group of trial portions if one portion is too light for your scale. For example, 20 portions totaling 8 g average 0.4 g each. At that rate 500 kits use 200 g before loss. YX130 has a 500 g reference bag.",
    "sampleQuestion": "Will small pieces stay inside a sample pouch?",
    "sampleAnswer": "The decorative slices are approximately 2 × 1 × 0.5 mm. Check the corners and seal after a handling trial. If you use a blend, inspect portions from the beginning and end of the run for settling.",
    "deliveryQuestion": "Can I request small portions for a US order?",
    "delivery": "Give the target net weight, acceptable variation, number of pouches, ZIP code and delivery date. Confirm filling feasibility, minimum quantity and packing time before pricing individual portions.",
    "country": "United States"
  },
  "YX625": {
    "reviewedOn": "2026-12-20",
    "question": "How much red heart topping should I set aside for a two-jar gift set?",
    "selection": "If each jar needs 2 g, 100 two-jar sets use 400 g of YX625. A 500 g reference bag leaves 100 g before filling loss. Compare one 4 g pouch per set with two 2 g pouches if buyers will decorate jars separately.",
    "sampleQuestion": "Will both jars show the same number of hearts?",
    "sampleAnswer": "The red hearts measure 5 mm and have a white inner outline. Set two trial jars side by side. If an exact count is important, ask for counted portions and confirm feasibility before approving the pack.",
    "deliveryQuestion": "How do I quote the two packaging options for a US launch?",
    "delivery": "Request 100 shared pouches or 200 individual pouches as alternatives. Give your ZIP code and arrival deadline. Compare minimum quantities, sample dates and freight for the same 400 g net requirement.",
    "country": "United States"
  },
  "RW979": {
    "reviewedOn": "2026-12-20",
    "question": "How many spotted dog flatbacks do I need for 150 pairs of hair clips?",
    "selection": "Allow one dog per clip. For 150 pairs you need 300 pieces, or three 100-piece bags by count. For matching pairs, specify how many pairs you want in each color and ask whether pairs can be sorted before packing.",
    "sampleQuestion": "Will the dog sit flat on my clip?",
    "sampleAnswer": "RW979 measures 21 × 34 × 9 mm overall. The contact area can be smaller than the outline. Request a photo of the back next to a ruler and test a sample on the clip with the hinge fully open.",
    "country": "United States",
    "deliveryQuestion": "Can I compare loose and color-paired US orders?",
    "delivery": "Send your ZIP code and the date you need the clips ready for assembly. Ask for the minimum order and dispatch estimate for each packing option, with freight and any pairing fee shown separately."
  },
  "RW26006": {
    "reviewedOn": "2026-12-20",
    "question": "Can I make 100 art kits with a brush, an easel and a paint mug in each?",
    "selection": "You need 100 of each motif. Three 100-piece bags of RW26006 cover the total of 300 pieces only. Ask for a count by motif before treating the assortment as 100 complete sets.",
    "sampleQuestion": "How much room should I allow on the backing card?",
    "sampleAnswer": "The listed size is approximately 20 × 15 mm. Lay one sample of each design on the card, leaving space between the brush handle, the easel legs and the mug. Check the full layout in the intended sleeve.",
    "country": "United States",
    "deliveryQuestion": "How do I price a complete set delivered to a US studio?",
    "delivery": "Give the studio ZIP code and class date. Request separate costs for sorting, packing and shipping. Divide the delivered total by the number of complete three-piece sets the supplier confirms."
  },
  "RW26050": {
    "reviewedOn": "2026-12-20",
    "question": "Can I order equal numbers of all twelve zodiac symbols?",
    "selection": "For 20 sets of twelve, request 20 pieces per sign. The total is 240. Three 100-piece bags cover that count, but a mixed bag may leave some signs short. Confirm the available symbols and minimum per sign before ordering.",
    "sampleQuestion": "Which measurement matters for a narrow label?",
    "sampleAnswer": "RW26050 is listed at approximately 10 × 20 mm. Compare the broadest symbol with the blank space on the label and check its orientation with the lettering in place.",
    "country": "United States",
    "deliveryQuestion": "What should I include for US fulfillment?",
    "delivery": "Send a breakdown by sign, the warehouse ZIP code and your labeling deadline. Ask whether separate labeled bags are available, how long sorting takes and what the freight estimate includes."
  },
  "RW26065": {
    "reviewedOn": "2026-12-20",
    "question": "How many pastry flatbacks will fill a miniature bakery display?",
    "selection": "For 60 displays with five pieces each, plan on 300 pieces. That equals three 100-piece reference bags of RW26065 before allowances. Specify which bread and pastry shapes must appear on each tray.",
    "sampleQuestion": "Will the pastries fit a shallow display shelf?",
    "sampleAnswer": "The listed size is approximately 10 × 15 mm. It does not establish the raised height. Ask for a side view and try a sample under the shelf above before fixing the tray spacing.",
    "country": "United States",
    "deliveryQuestion": "How can I compare packing costs for US bakery kits?",
    "delivery": "Request one price for loose bags and a second for five-piece portions if available. Include the ZIP code and assembly date. Compare freight, minimums and packing time on the same 300-piece basis."
  },
  "RW26023": {
    "reviewedOn": "2026-12-20",
    "question": "Will a cow cookie flatback fit beside a phone camera?",
    "selection": "Trace the 25 × 35 mm outline of RW26023 on paper and place it beside the camera opening. Check the corners against the case rim. Use a sample to confirm the raised details clear the camera surround.",
    "sampleQuestion": "How many bags cover a run of 180 cases?",
    "sampleAnswer": "At one per case, two 100-piece bags provide 200 pieces. That leaves 20 before any samples or rejects. Approve the white icing and brown markings against the production sample.",
    "country": "United States",
    "deliveryQuestion": "What should a US case assembler request?",
    "delivery": "Include your case model, a marked placement photo, ZIP code and assembly date. Ask for sample timing, the bulk minimum and a separate shipping estimate after sample approval."
  },
  "RW25729": {
    "reviewedOn": "2026-12-20",
    "question": "Can I specify a fruit and carrot mix for 80 craft kits?",
    "selection": "For two strawberries, one peach and one carrot per kit, request 160 strawberries, 80 peaches and 80 carrots. Four 100-piece bags cover the 320-piece total by count. Confirm whether that exact mix is available.",
    "sampleQuestion": "Do the three shapes fit the same compartment?",
    "sampleAnswer": "RW25729 is listed at approximately 21 × 24 mm. Ask for each outline beside a ruler. Test the carrot tip and the wider peach in the same insert before ordering the tray.",
    "country": "United States",
    "deliveryQuestion": "What affects the price per kit shipped to the US?",
    "delivery": "Provide your receiving ZIP code and required arrival date. Compare loose mixed bags with a sorted quote including any extra packing time. Count only sets that meet your requested ratio."
  },
  "RW26410": {
    "reviewedOn": "2026-12-20",
    "question": "How many bags of miniature white cats do I need for 150 displays?",
    "selection": "RW26410 has a reference pack of 200 figurines. Two per display requires 300 cats, so two full bags supply 400 pieces. If each display needs two different poses, confirm the counts by pose first.",
    "sampleQuestion": "How can I check whether the cats fit on a miniature shelf?",
    "sampleAnswer": "The listed size is approximately 29 × 23 mm. Ask for the footprint and height of each pose. Test the tallest figure under the shelf and the widest base near its edge.",
    "country": "United States",
    "deliveryQuestion": "How should I compare freight for US display orders?",
    "delivery": "Ask for carton dimensions and gross weight for two bags, then request a freight quote to your ZIP code. Include the display setup date and confirm the minimum quantity for selected poses."
  },
  "RW26064": {
    "reviewedOn": "2026-12-20",
    "question": "What should I check before ordering blue butterfly pendants for gift tags?",
    "selection": "RW26064 measures 38 × 39 mm overall. Ask for a close view of the attachment point and its clear opening before choosing cord or rings. Test the actual connector and check how the butterfly hangs against the printed tag.",
    "sampleQuestion": "How many pendants do I need for 250 tags?",
    "sampleAnswer": "One butterfly per tag takes 250 pieces. Three 100-piece bags provide 300 pendants. Confirm which fittings, if any, are included and list extra hardware separately.",
    "country": "United States",
    "deliveryQuestion": "How do I request US delivery for a tagging run?",
    "delivery": "Send the destination ZIP code and tag assembly deadline. Ask for separate sample and bulk dispatch dates and a freight estimate for the approved pendant and hardware selection."
  },
  "RW25947": {
    "reviewedOn": "2026-12-20",
    "question": "How much space should I allow for a miniature Christmas tree?",
    "selection": "RW25947 is listed at 29 × 26 × 26 mm. For a winter village, check the tree inside the closed display box, including the base and any protective insert. Ask for an upright photo with a ruler to confirm orientation.",
    "sampleQuestion": "How many trees will cover 75 winter scenes?",
    "sampleAnswer": "Three per scene requires 225 trees. Three 100-piece bags give 300 pieces before losses. Send a color reference if every scene needs the same combination of translucent pastels.",
    "country": "United States",
    "deliveryQuestion": "How should I plan a US seasonal delivery?",
    "delivery": "Work back from the date your displays must be assembled. Supply that date and a ZIP code, then request the sample review period, packing time, dispatch date and estimated transit separately."
  },
  "RW25988": {
    "reviewedOn": "2026-12-20",
    "question": "Can I use the same Christmas flatback mix on two sizes of card?",
    "selection": "RW25988 spans 15–30 mm. Check the smallest card against the largest design. If the usable area is under 30 mm, ask which motifs fit and whether smaller pieces can be separated.",
    "sampleQuestion": "How many bags do I need for 120 two-piece cards?",
    "sampleAnswer": "The order needs 240 pieces. Three 100-piece mixed bags supply 300 by count. A fixed pairing on every card requires 120 of each selected design. Ask for the actual mix before planning a matching run.",
    "country": "United States",
    "deliveryQuestion": "How do I quote a US holiday card order by usable quantity?",
    "delivery": "Send your maximum usable size, required pairs, ZIP code and card assembly date. Ask whether size sorting changes the minimum or dispatch time, and compare the cost including freight per finished card."
  },
  "RW1917": {
    "reviewedOn": "2026-12-12",
    "question": "How many bags of dessert resin flatbacks do I need for 250 four-piece kits?",
    "selection": "Four pieces per kit × 250 kits = 1,000 flatbacks, or ten 100-piece bags by total count. If each kit needs four distinct desserts, list the four motifs and request 250 of each. Extra mixed bags cannot guarantee the missing motif. Ask for a sorted quote alongside the standard mixed-bag quote.",
    "delivery": "For a US craft kit order, give the ship-to city, state and ZIP code. Ten 100-piece bags provide 1,000 mixed flatbacks before sorting. Ask for separate figures for the pieces, motif sorting, kit packing and freight. Divide the comparable quote total by the number of complete kits you can assemble. Ask which charges are payable on arrival and whether the estimated arrival meets your kit assembly date.",
    "country": "United States",
    "deliveryQuestion": "How do I get a US delivery quote for bulk dessert flatback charms?",
    "sampleQuestion": "How do I check the size and back of miniature resin dessert charms?",
    "sampleAnswer": "RW1917 contains flat-backed resin dessert pieces without threading holes. Motifs include cakes, doughnuts and lollipops. The listed size range is 20–30 mm across the assortment, and each mixed bag contains 100 pieces. Ask for front, side and back views beside a millimetre ruler. Check the widest pieces against your kit compartments and the flat back against the surface you plan to use. Confirm the motif breakdown for your order against the sample."
  },
  "YX3194": {
    "reviewedOn": "2026-12-12",
    "question": "How much rainbow and cloud polymer clay mix will fill 200 slime kits?",
    "selection": "At a planned 5 g per kit, 200 kits use 1,000 g before handling loss. That equals one 1 kg reference bag of YX3194. Tare an empty pouch, weigh a trial portion and check its appearance in your kit. Measure losses in your own packing trial before ordering extra material.",
    "delivery": "For Australian slime kits, specify decorative polymer clay sprinkles and your suburb, state and postcode. Compare one 1 kg bag with 200 individually packed 5 g pouches. Ask whether portioning is available and what it adds to the packing time. Request goods and freight as separate amounts in the same currency, with carton dimensions, gross weight and any destination charges identified. Divide the quoted total by the net kilograms of clay. Request estimated dispatch and arrival for the bulk bags or the portioned packs you selected.",
    "country": "Australia",
    "deliveryQuestion": "How do I compare delivered prices to Australia for bulk polymer clay sprinkles for craft kits?",
    "sampleQuestion": "Can I order rainbow and cloud clay sprinkles in 5 g pouches for 200 slime kits?",
    "sampleAnswer": "YX3194 is a pastel blend of rainbow and cloud shapes with decorative polymer clay sprinkles for slime and shaker cards. The pieces have no threading holes. The standard pack is 1,000 g per bag. For 200 kits, ask for a bulk quote and a separate quote for 200 pouches at 5 g net each, subject to packing availability. Specify pouch dimensions and any label requirements. Request a sample showing the rainbow and cloud slices beside a millimetre ruler, including an edge view for thickness. Approve the colour and motif mix before packing."
  },
  "SLM10008": {
    "question": "How do I quote individual pastel flower sachets?",
    "selection": "For 250 kits with a 10 g sachet each, request 250 filled sachets totaling 2.5 kg net. The 10 g format is a quotation request. Approve the flower assortment against a sample and ask for the MOQ and unit price for that bag size.",
    "delivery": "Send your Canadian city, province and postal code with the proposed sachet weight and number of kits. Ask for sample availability, sample freight and expected arrival first. Keep a photo and weight of the approved assortment. Request a separate bulk quote showing filling time after approval, bulk dispatch, freight, carrier transit and any charges due at delivery. Give the date your Canadian packing team needs the sachets on hand.",
    "country": "Canada",
    "deliveryQuestion": "Can I approve a pastel flower slime charm sample before bulk delivery to Canada?"
  },
  "MA084": {
    "reviewedOn": "2026-12-12",
    "question": "Will holographic hollow star sequins fit through a shaker charm fill opening?",
    "selection": "MA084 has a star-shaped outline, an open centre and a holographic finish. For a shaker charm, compare the widest outer span of a sample with the fill opening. The approximate 2 mm measurement refers to the opening in the star itself. Measure the narrowest clear opening in your shaker. For a slot, record both its length and width. Try several stars in the actual opening before ordering. Check that the points pass freely and that the stars still move once the shaker is sealed.",
    "delivery": "For delivery to the UK, compare loose holographic hollow star confetti with individually bagged portions at the same net weight. For 500 kits, specify the approved grams per bag and request a separate filling charge. Send the delivery town, UK postcode and packing deadline. Ask for bulk and portioned bag prices, carton dimensions and gross weight, freight to that postcode, and which destination charges are included. Request the estimated arrival for each packing option.",
    "country": "United Kingdom",
    "deliveryQuestion": "What do I need for a UK delivery estimate for bulk hollow star confetti?",
    "sampleQuestion": "How much hollow star confetti should I order for 500 kits?",
    "sampleAnswer": "Tare an empty container, weigh the stars used in one approved sample and multiply the net grams by 500. For example, a trial fill of 2 g would require 1,000 g before handling loss. Use your measured fill weight when requesting loose or portioned packing. The example does not specify the weight of a star or the standard pack."
  }
};

await syncDirectoryCounts();

for (const category of categories) {
  const categoryProducts = products.filter((product) => product.categorySlug === category.slug);
  const source = categoryHtml.get(category.slug);
  let index = 0;
  let nextHtml = source.html.replace(
    /<article class="product-card-v2"([^>]*)>([\s\S]*?)<\/article>/g,
    (article) => {
      const product = categoryProducts[index++];
      const originalQuoteTag = article.match(/<a class="btn btn-primary get-quote"[\s\S]*?<\/a>/)?.[0];
      if (!originalQuoteTag) throw new Error(`Missing quote link for ${product.sku}`);
      const selection = buyerCardBySku.get(product.sku);
      let quoteTag = originalQuoteTag;
      if (selection) {
        const quoteUrl = new URL(decodeHtml(quoteTag.match(/href="([^"]+)"/)[1]), 'https://www.haibucrafts.com');
        // Keep the category in entry_page (added by inquiry-experience.js),
        // while the product landing page identifies the exact selected item.
        quoteUrl.searchParams.set('product_code', product.sku);
        quoteUrl.searchParams.set('product', product.title);
        quoteUrl.searchParams.set('category', product.categorySlug);
        quoteUrl.searchParams.set('image', product.image);
        quoteUrl.searchParams.set('landing_page', product.previewPath);
        quoteTag = quoteTag.replace(/href="[^"]+"/, `href="${escapeHtml(quoteUrl.pathname + quoteUrl.search)}"`);
      }
      const actions = `<div class="product-card-actions"><a class="btn btn-light product-detail-link" href="${product.previewPath}">View Details</a>${quoteTag}</div>`;
      let card = article.replace(/ data-buyer-comparison="[^"]*"/g, '')
        .replace(/<dl class="buyer-card-specs"[\s\S]*?<\/dl>/g, '')
        .replace(/<p class="buyer-card-selection">[\s\S]*?<\/p>/g, '');
      if (selection) {
        const hole = product.categorySlug === 'resin-charms'
          ? batchRecordsBySku.get(product.sku)?.product.specificationLines?.find((line) => line.startsWith('Hole: '))?.slice('Hole: '.length)
          : null;
        const cardFacts = {
          ...product,
          material: selection.sourceRefs.length ? product.material : null,
          hole
        };
        card = card.replace('class="product-card-v2"', `class="product-card-v2" data-buyer-comparison="${product.sku}"`)
          .replace('</h3>', `</h3>${renderBuyerCardSpecs(cardFacts, escapeHtml)}`);
      }
      if (card.includes('<div class="product-card-actions">')) {
        return card.replace(/<div class="product-card-actions">[\s\S]*?<\/div>/, actions);
      }
      return card.replace(originalQuoteTag, actions);
    }
  );
  nextHtml = nextHtml.replace(/<button[^>]*data-product-filter="buyer-comparison"[^>]*>[\s\S]*?<\/button>/g, '')
    .replace(/<p class="buyer-card-guide">[\s\S]*?<\/p>/g, '');
  const selectedCount = categoryProducts.filter((product) => buyerCardBySku.has(product.sku)).length;
  if (selectedCount) {
    nextHtml = nextHtml.replace(/(<div class="filter-row"[^>]*>)/,
      `$1<button class="filter-chip" data-product-filter="buyer-comparison" type="button">Compare specs (${selectedCount})</button>`)
      .replace('<div class="product-grid-v2">', '<p class="buyer-card-guide">Compare material, size and source packing for 20 selected products. Use Add to Quote to shortlist multiple SKUs and <a href="/v2-preview/quote/?quote_list=1&amp;source=quote-list">review your quote list</a>. Confirm mix proportions and minimum order quantities by inquiry.</p><div class="product-grid-v2">');
  }
  nextHtml = nextHtml.replace(
    /(<strong data-product-count>)\d+ products(<\/strong>)/,
    `$1${categoryProducts.length} products$2`
  );
  await writeFile(source.file, nextHtml, 'utf8');
}

for (const category of categories) {
  const categoryProducts = products.filter((product) => product.categorySlug === category.slug);
  const existingCategoryProducts = categoryProducts.filter((product) => !product.batchProduct);
  for (const [position, product] of categoryProducts.entries()) {
    const relatedPool = product.batchProduct ? categoryProducts : existingCategoryProducts;
    const relatedPosition = product.batchProduct ? position : relatedPool.indexOf(product);
    const related = product.relatedSkus.length
      ? product.relatedSkus.map((sku) => productsBySku.get(sku))
      : relatedPool.length < 4 ? relatedPool.filter(item => item.sku !== product.sku).slice(0, 3) : [
        relatedPool[(relatedPosition + 1) % relatedPool.length],
        relatedPool[(relatedPosition + 2) % relatedPool.length],
        relatedPool[(relatedPosition + 3) % relatedPool.length]
      ];
    if (related.length !== Math.min(3, categoryProducts.length - 1) || new Set(related.map(item => item?.sku)).size !== related.length || related.some((item) => !item || item.sku === product.sku || item.categorySlug !== category.slug)) {
      throw new Error(`Invalid related-product configuration for ${product.sku}`);
    }
    if (product.sku === 'MA084') {
      product.overview = 'MA084 hollow star sequins have an outer diameter of approximately 3 mm and a centre opening of approximately 2 mm. Standard packing is 500 g per bag.';
      product.customMetaDescription = 'Holographic hollow star sequins for shaker kits. Check MA084 against your fill opening and compare loose confetti with individually packed portions.';
    }
    const description = product.customMetaDescription || metaDescription(product);
    const quoteParams = new URLSearchParams({
      source: 'product-detail',
      category: product.categorySlug,
      product_code: product.sku,
      product: product.title,
      image: product.image,
      landing_page: product.previewPath
    });
    const standardSequinPack = product.sku === 'MA084' || product.sku === 'MA175';
    if (standardSequinPack) quoteParams.set('packaging', '500 g/bag');
    // Only the reviewed product pages use the in-flow WhatsApp links on phones.
    const packStyles = standardSequinPack || product.sku === 'SLM26529'
      ? `  <style>
    .product-detail-gallery .product-detail-gallery-note { grid-row: 2; font-size: 14px; color: var(--ink, #172033); font-weight: 600; }
    @media (max-width: 760px) { body[data-page] [data-site-footer] .whatsapp-float { display: none; } }
  </style>\n`
      : '';
    const quoteHref = `/v2-preview/quote/?${quoteParams.toString().replaceAll('&', '&amp;')}`;
    const ordering = orderingQuestions[product.sku];
    if (ordering?.reviewedOn && ordering.reviewedOn > product.lastModified) {
      product.lastModified = ordering.reviewedOn;
    }
    const packingDecision = product.purchasing?.packingUnit || (product.packingOptions.length ? product.packingOptions.join(' / ') : 'Confirm by quotation');
    const quoteWeightMarkup = product.purchasing?.quotePackWeightsGrams.length
      ? `${product.sku === 'SLM26529' ? '<h3>Standard 5 g bag and custom weight requests</h3>' : '<h3>Request a bag weight</h3>'}<div class="actions">${product.purchasing.quotePackWeightsGrams.map((grams) => `<a class="btn btn-light" href="${quoteHref}&amp;packaging=${grams}%20g%2Fbag">Ask about ${grams} g/bag</a>`).join('')}</div>`
      : '';
    const purchasingMarkup = product.purchasing
      ? product.purchasing.buyerComparison
        ? `<div class="product-purchasing" data-purchasing-sku="${product.sku}"><h2>Buyer comparison details</h2><dl><dt>Material</dt><dd>${escapeHtml(product.material)}</dd><dt>Dimensions</dt><dd>${escapeHtml(product.dimensions)}</dd><dt>Suggested use</dt><dd>${escapeHtml(product.approvedListing?.recommendedApplications || product.uses)}</dd><dt>Packing unit</dt><dd>${escapeHtml(packingDecision)}</dd><dt>MOQ</dt><dd>${escapeHtml(product.purchasing.moq)}</dd><dt>Sample time</dt><dd>${escapeHtml(product.purchasing.sampleTime)}</dd><dt>Lead time</dt><dd>${escapeHtml(product.purchasing.dispatchLeadTime)}</dd></dl><p>${escapeHtml(product.purchasing.packingNote)} ${product.sku === 'SLM26529' ? 'For custom orders, confirm the mix, bag weight and sample timing with our sales team.' : 'Please confirm included components, any mix proportions, pack net weight and sample timing with our sales team before ordering.'}</p>${quoteWeightMarkup}</div>`
        : `<div class="product-purchasing" data-purchasing-sku="${product.sku}"><h2>Wholesale ordering options</h2><dl><dt>Packaging</dt><dd>${product.packingOptions.length ? product.packingOptions.join(' / ') : 'Confirm by quotation'}</dd><dt>Size details</dt><dd>${escapeHtml(product.dimensions)}</dd><dt>MOQ</dt><dd>${escapeHtml(product.purchasing.moq)}</dd><dt>Dispatch lead time</dt><dd>${escapeHtml(product.purchasing.dispatchLeadTime)}</dd></dl><h3>Request a bag weight</h3><p>${escapeHtml(product.purchasing.packingNote)} Please confirm included components, any mix proportions, pack net weight and sample timing with our sales team before ordering.</p><div class="actions">${product.purchasing.quotePackWeightsGrams.map((grams) => `<a class="btn btn-light" href="${quoteHref}&amp;packaging=${grams}%20g%2Fbag">Ask about ${grams} g/bag</a>`).join('')}</div></div>`
      : '';
    const structuredData = JSON.stringify(inquiryPageSchema(product, description)).replaceAll('<', '\\u003c');
    const galleryStylesheet = product.gallery.length
      ? '  <link rel="stylesheet" href="/v2-preview/assets/product-gallery.css">\n'
      : '';
    const mediaMarkup = product.gallery.length
      ? `<div class="product-detail-gallery" data-product-gallery${product.purchasing ? ' data-purchasing-gallery' : ''}>
            <figure class="product-detail-media">
              <img data-product-gallery-main src="${escapeHtml(product.gallery[0].src)}" width="${product.gallery[0].width || 1000}" height="${product.gallery[0].height || 1000}"${product.preserveImageRatio ? ' style="object-fit:contain"' : ''} decoding="async" fetchpriority="high" alt="${escapeHtml(product.gallery[0].alt)}">
              <span>${escapeHtml(product.mediaLabel || 'Actual product photo')}</span>
            </figure>
            <div class="product-detail-thumbs" aria-label="${escapeHtml(product.title)} gallery">
              ${product.gallery.map((item, index) => `<button class="product-detail-thumb" type="button" data-product-gallery-thumb data-src="${escapeHtml(item.src)}" data-alt="${escapeHtml(item.alt)}" aria-label="Show image ${index + 1} of ${product.gallery.length}" aria-current="${index === 0 ? 'true' : 'false'}"><img src="${escapeHtml(item.src)}" width="${item.width || 1000}" height="${item.height || 1000}"${product.preserveImageRatio ? ' style="object-fit:contain"' : ''} loading="lazy" decoding="async" alt="${escapeHtml(item.alt)} thumbnail"></button>`).join('\n              ')}
            </div>
            <p class="product-detail-gallery-note">${escapeHtml(product.galleryNote || (product.gallery.length === 6 ? 'Six actual product views are shown. Electronic-scale photos remain internal sourcing references and are not published.' : `${product.gallery.length} product views are shown.`))}</p>
          </div>`
      : `<div class="product-detail-media">
            <img src="${escapeHtml(product.image)}" width="${product.purchasing ? 1000 : 800}" height="${product.purchasing ? 1000 : 800}" decoding="async"${product.purchasing ? ' fetchpriority="high"' : ''} alt="${escapeHtml(product.alt)}">
            <span>Actual catalog image</span>
          </div>`;
    const packingReference = product.purchasing || product.packingOptions.length
      ? `<div class="product-packing-reference">
            <h3>Packing options/reference</h3>
            <ul class="pack-option-list">${product.packingOptions.length ? product.packingOptions.map((option) => `<li>${escapeHtml(option)}</li>`).join('') : product.purchasing?.buyerComparison ? `<li>${escapeHtml(packingDecision)}</li>` : '<li>Confirm by quotation</li>'}</ul>
            <p class="b2b-note">${product.purchasing ? 'Other bag weights can be requested for quotation; availability is confirmed with sales.' : 'These are source-sheet packing references, not guaranteed specifications.'} Final pack weight, mix ratio, carton details and gross weight are confirmed with the quotation and order specification.</p>
          </div>`
      : '';
    const sourceReferenceRows = [
      product.dimensions ? `            <tr><th>${product.purchasing ? 'Size details' : 'Reference size'}</th><td>${escapeHtml(product.dimensions)}</td></tr>` : null,
      product.referenceColor ? `            <tr><th>Color</th><td>${escapeHtml(product.referenceColor)}</td></tr>` : null,
      product.referencePackWeight ? `            <tr><th>Reference pack weight</th><td>${escapeHtml(product.referencePackWeight)}</td></tr>` : null,
      product.sourcePacking ? `            <tr><th>Source packing</th><td>${escapeHtml(product.sourcePacking)}</td></tr>` : null
    ].filter(Boolean).join('\n');
    const galleryScript = product.gallery.length
      ? '  <script src="/v2-preview/assets/product-gallery.js"></script>\n'
      : '';
    const buyerFit = product.buyerHeading && product.buyerCopy && product.applications.length
      ? `<section class="section" data-buyer-fit="${escapeHtml(product.sku)}"><div class="container split"><div><span class="eyebrow">Wholesale buyer fit</span><h2>${escapeHtml(product.buyerHeading)}</h2><p>${escapeHtml(product.buyerCopy)}</p></div><div class="card"><h3>Application directions</h3><ul class="checklist">${product.applications.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul><p>These are decorative craft components, not edible products. Exact dimensions, composition, mix ratio, packing and lead time are confirmed against the approved sample and quotation.</p></div></div></section>`
      : '';
    const highlights = product.sku === 'MA084'
      ? ['Check the widest part of a sample against the shaker slot', 'Weigh a trial fill to calculate the net grams per kit', 'Ask for loose and portioned prices for the same total weight']
      : product.approvedListing?.keySellingPoints;
    const highlightsMarkup = highlights
      ? highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n              ')
      : `<li>${product.batchProduct ? 'Sample and product-code based quotation' : 'Product-code based quotation'}</li>
              <li>${product.batchProduct ? 'Mixed-SKU and private-label packaging review' : 'Mixed-SKU and packaging review'}</li>
              <li>${product.batchProduct ? 'Lead-time and destination-market document review' : 'Export and documentation coordination'}</li>`;
    const productInformationSection = product.approvedListing
      ? `<section class="section alt" data-approved-listing="${escapeHtml(product.sku)}">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">${escapeHtml(product.approvedListing.seasonalTheme)}</span>
          <h2>Detailed Product Description</h2>
          <p>${escapeHtml(product.approvedListing.detailedDescription)}</p>
        </div>
        <div class="split">
          <div class="card">
            <h3>Specifications</h3>
            <ul class="checklist">${product.approvedListing.specificationLines.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
          </div>
          <div class="card">
            <h3>Customization Options</h3>
            <p>${escapeHtml(product.approvedListing.customizationOptions)}</p>
            <h3>Recommended Applications</h3>
            <p>${escapeHtml(product.approvedListing.recommendedApplications)}</p>
            <h3>Packaging &amp; MOQ</h3>
            <p>${escapeHtml(product.approvedListing.packagingMoq)}</p>
          </div>
        </div>
      </div>
    </section>`
      : `<section class="section alt">
      <div class="container product-detail-spec-layout">
        <div>
          <span class="eyebrow">Buyer Reference</span>
          <h2>Product information to confirm before ordering.</h2>
          <p>Use this page as a sourcing reference, then confirm the approved sample and written quotation before production.</p>
        </div>
        <table class="spec-table product-detail-table">
          <tbody>
            <tr><th>Product code</th><td>${escapeHtml(product.sku)}</td></tr>
            <tr><th>Product family</th><td>${escapeHtml(product.categoryLabel)}</td></tr>
            <tr><th>Style direction</th><td>${escapeHtml(product.type)}</td></tr>
            <tr><th>Common applications</th><td>${escapeHtml(product.uses)}</td></tr>
            <tr><th>Material scope</th><td>${escapeHtml(product.material)}</td></tr>
${sourceReferenceRows ? `${sourceReferenceRows}\n` : ''}            ${product.purchasing ? product.purchasing.buyerComparison ? `<tr><th>Packing unit</th><td>${escapeHtml(packingDecision)}</td></tr><tr><th>MOQ</th><td>${escapeHtml(product.purchasing.moq)}</td></tr><tr><th>Sample time</th><td>${escapeHtml(product.purchasing.sampleTime)}</td></tr><tr><th>Lead time</th><td>${escapeHtml(product.purchasing.dispatchLeadTime)}</td></tr>` : `<tr><th>Packaging</th><td>${product.packingOptions.length ? product.packingOptions.join(', ') : 'Confirm by quotation'}</td></tr><tr><th>MOQ</th><td>${escapeHtml(product.purchasing.moq)}</td></tr><tr><th>Dispatch lead time</th><td>${escapeHtml(product.purchasing.dispatchLeadTime)}</td></tr>` : '<tr><th>MOQ and lead time</th><td>Confirmed against quantity, packing, customization and current production scheduling.</td></tr>'}
            <tr><th>Testing documents</th><td>Reviewed for the exact SKU, intended use and destination market; no blanket certificate claim applies.</td></tr>
          </tbody>
        </table>
      </div>
    </section>`;
    const keywordsMeta = product.approvedListing?.seoKeywords
      ? `  <meta name="keywords" content="${escapeHtml(product.approvedListing.seoKeywords)}">\n`
      : '';

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(seoTitle(product))}</title>
  <meta name="description" content="${escapeHtml(description)}">
${keywordsMeta}  <meta name="robots" content="noindex,nofollow">
  <link rel="stylesheet" href="/v2-preview/assets/site-v2.css">
  <link rel="stylesheet" href="/v2-preview/assets/site-v2-fixes.css">
  <link rel="stylesheet" href="/v2-preview/assets/product-detail.css">
${galleryStylesheet}${packStyles}  <script type="application/ld+json">${structuredData}</script>
</head>
<body data-page="${escapeHtml(product.categorySlug)}">
  <div data-site-header></div>
  <main>
    <section class="product-detail-hero">
      <div class="container">
        <div class="breadcrumbs"><a href="/v2-preview/">Home</a> / <a href="/v2-preview/products/">Products</a> / <a href="/v2-preview/products/${escapeHtml(product.categorySlug)}/">${escapeHtml(product.categoryLabel)}</a> / ${escapeHtml(product.sku)}</div>
        <div class="product-detail-layout">
          ${mediaMarkup}
          <div class="product-detail-copy">
            <div class="product-detail-badges"><span class="sku-badge">${escapeHtml(product.sku)}</span><span class="product-type">${escapeHtml(product.type)}</span></div>
            <span class="eyebrow">${escapeHtml(product.categoryLabel)}</span>
            <h1>${escapeHtml(product.title)}</h1>
            <p>${escapeHtml(product.overview)}</p>${purchasingMarkup ? `\n            ${purchasingMarkup}` : ""}
            <ul class="product-detail-highlights">
              ${highlightsMarkup}
            </ul>
            <div class="actions">
              <a class="btn btn-primary" href="${quoteHref}">Request Quote for ${escapeHtml(product.sku)}</a>
              <a class="btn btn-light" href="/v2-preview/products/${escapeHtml(product.categorySlug)}/">Back to Category</a>
            </div>
            ${ordering?.sampleQuestion ? `<p class="product-detail-note"><a href="#kit-planning">Check fit and quantity</a> · <a href="#delivery-quote">Delivery to ${escapeHtml(ordering.country)}</a></p>` : ''}<p class="product-detail-note">Pricing, MOQ, lead time and document availability are confirmed after reviewing the exact product code, packing format, quantity and destination market.</p>
          </div>
        </div>
      </div>
    </section>

    ${buyerFit ? `${buyerFit}\n    ` : ''}${productInformationSection}${ordering ? `
    <section class="section"><div class="container">
      <h2${ordering.sampleQuestion ? ' id="kit-planning"' : ''}>${escapeHtml(ordering.question)}</h2>
      <p>${escapeHtml(ordering.selection)}</p>${ordering.sampleQuestion ? `
      <h3>${escapeHtml(ordering.sampleQuestion)}</h3>
      <p>${escapeHtml(ordering.sampleAnswer)}</p>` : ''}
      <h3 id="delivery-quote">${escapeHtml(ordering.deliveryQuestion)}</h3>
      <p>${escapeHtml(ordering.delivery)}</p>
      <a href="${quoteHref}&amp;destination=${encodeURIComponent(ordering.country)}">Request a delivery quote for ${escapeHtml(product.sku)} to ${escapeHtml(ordering.country)}</a>
    </div></section>` : ''}

    <section class="section">
      <div class="container split">
        <div>
          <span class="eyebrow">Quotation Checklist</span>
          <h2>Send a complete requirement for a faster review.</h2>
          <ul class="checklist">
            <li>Reference product code ${escapeHtml(product.sku)}</li>
            <li>State quantity and packing unit</li>
            <li>Add color, mix-ratio or artwork requirements</li>
            <li>Include destination country and intended application</li>
            <li>Request any required testing or compliance documents</li>
          </ul>${packingReference ? `
          ${packingReference}` : ''}
        </div>
        <div class="product-detail-cta">
          <span class="eyebrow">B2B Inquiry</span>
          <h2>Need this item in a mixed or private-label program?</h2>
          <p>Send the selected product codes together with quantities, packaging requirements and the delivery market.</p>
          <a class="btn btn-primary" href="${quoteHref}">Start Product Inquiry</a>
        </div>
      </div>
    </section>

    <section class="section alt">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Related ${escapeHtml(product.categoryLabel)}</span>
          <h2>Continue comparing products in this family.</h2>
        </div>
        <div class="product-related-grid">
          ${related.map((item) => `<a class="product-related-card" href="${item.previewPath}"><img src="${escapeHtml(item.image)}" width="${item.preserveImageRatio ? item.gallery[0].width : 800}" height="${item.preserveImageRatio ? item.gallery[0].height : 800}"${item.preserveImageRatio ? ' style="object-fit:contain"' : ''} loading="lazy" decoding="async" alt="${escapeHtml(item.alt)}"><div><span>${escapeHtml(item.sku)}</span><h3>${escapeHtml(item.title)}</h3></div></a>`).join('\n          ')}
        </div>
      </div>
    </section>
  </main>
  <div data-site-footer></div>
  <script src="/v2-preview/assets/components.js"></script>
  <script src="/v2-preview/assets/site-v2.js"></script><script src="/v2-preview/assets/inquiry-experience.js?v=20260929-simple" defer></script>
${galleryScript}</body>
</html>
`;

    const directory = path.join(productsRoot, product.categorySlug, product.detailSlug);
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, 'index.html'), html.replace(/[ \t]+$/gm, ''), 'utf8');
  }
}

await writeFile(catalogPath, JSON.stringify({
  generatedAt: catalogGeneratedAt,
  count: products.length,
  products: products.map((product) => ({
    sku: product.sku,
    title: product.title,
    category: product.categorySlug,
    categoryLabel: product.categoryLabel,
    type: product.type,
    image: product.image,
    gallery: product.gallery.map((item) => item.src),
    previewPath: product.previewPath,
    productionPath: product.productionPath
  }))
}, null, 2), 'utf8');

await writeFile(path.join(previewRoot, 'assets', 'catalog-search-specs.json'), JSON.stringify(Object.fromEntries(products.map(product => [product.sku, [verifiedSpecs.products[product.sku]?.material || '', ...(product.applications || [])].filter(Boolean).join(' ') ]).filter(([, value]) => value))), 'utf8');

const seoMap = JSON.parse(await readFile(seoMapPath, 'utf8'));
const productRoutes = products.map((product) => ({
  previewPath: product.previewPath,
  productionPath: product.productionPath,
  title: seoTitle(product),
  description: product.customMetaDescription || metaDescription(product),
  type: 'website',
  lastModified: product.lastModified,
  index: true,
  generatedProduct: true
}));
const baseRoutes = seoMap.routes.filter((route) => !route.generatedProduct);
const buyerCardCategoryPaths = new Set(buyerCardSelection.products.map((item) => `/v2-preview/products/${item.category}/`));
for (const route of baseRoutes) {
  if (buyerCardCategoryPaths.has(route.previewPath) && (!route.lastModified || route.lastModified < buyerCardSelection.reviewedOn)) {
    route.lastModified = buyerCardSelection.reviewedOn;
  }
}
const quoteIndex = baseRoutes.findIndex((route) => route.productionPath === '/request-quote/');
baseRoutes.splice(quoteIndex < 0 ? baseRoutes.length : quoteIndex, 0, ...productRoutes);
seoMap.routes = baseRoutes;
await writeFile(seoMapPath, `${JSON.stringify(seoMap, null, 2)}\n`, 'utf8');

const migrationMap = JSON.parse(await readFile(migrationMapPath, 'utf8'));
const generatedPages = products.map((product) => ({
  source: `v2-preview/products/${product.categorySlug}/${product.detailSlug}/index.html`,
  destination: `${product.productionPath.slice(1)}index.html`,
  action: 'create',
  productionPath: product.productionPath,
  generatedProduct: true
}));
const basePages = migrationMap.pages.filter((page) => !page.generatedProduct);
const quotePageIndex = basePages.findIndex((page) => page.productionPath === '/request-quote/');
basePages.splice(quotePageIndex < 0 ? basePages.length : quotePageIndex, 0, ...generatedPages);
migrationMap.version = '2026-09-07-resin-products';
migrationMap.pages = basePages;
const requiredSharedAssets = [
  { source: 'v2-preview/assets/category-ux.css', destination: 'assets/v2/category-ux.css' },
  { source: 'v2-preview/assets/product-directory.css', destination: 'assets/v2/product-directory.css' },
  { source: 'v2-preview/assets/product-detail.css', destination: 'assets/v2/product-detail.css' },
  { source: 'v2-preview/assets/product-gallery.css', destination: 'assets/v2/product-gallery.css' },
  { source: 'v2-preview/assets/product-gallery.js', destination: 'assets/v2/product-gallery.js' },
  { source: 'v2-preview/assets/product-catalog.json', destination: 'assets/v2/product-catalog.json' },
  { source: 'v2-preview/assets/catalog-search.js', destination: 'assets/v2/catalog-search.js' },
  { source: 'v2-preview/assets/catalog-search-specs.json', destination: 'assets/v2/catalog-search-specs.json' }
];
for (const asset of requiredSharedAssets) {
  if (!migrationMap.sharedAssets.some((item) => item.source === asset.source)) {
    migrationMap.sharedAssets.push(asset);
  }
}
await writeFile(migrationMapPath, `${JSON.stringify(migrationMap, null, 2)}\n`, 'utf8');

const sitemapUrls = seoMap.routes
  .filter((route) => route.index)
  .map((route) => {
    const isHome = route.productionPath === '/';
    const isProduct = route.generatedProduct;
    const priority = isHome ? '1.0' : isProduct ? '0.8' : route.productionPath.startsWith('/products/') ? '0.9' : '0.7';
    const changefreq = isProduct || route.type === 'article' ? 'monthly' : route.productionPath.startsWith('/products') || route.productionPath === '/blog/' ? 'weekly' : 'monthly';
    return `  <url><loc>${seoMap.site.origin}${route.productionPath}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
  });
await writeFile(sitemapPath, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`, 'utf8');

console.log(`Generated ${products.length} product detail pages, card links, SEO routes and production mappings.`);

