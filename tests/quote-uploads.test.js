import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

class Element {
  constructor() { this.children = []; this.events = {}; this.dataset = {}; this.value = ''; }
  append(...children) { this.children.push(...children); }
  appendChild(child) { this.append(child); }
  replaceChildren() { this.children = []; }
  setAttribute() {}
  removeAttribute() {}
  addEventListener(name, handler) { this.events[name] = handler; }
  focus() {}
}

function reference(name, size = 100, type = 'image/jpeg') {
  return new File([new Uint8Array(size)], name, { type, lastModified: 1 });
}

async function fixture({ webp = true, decode, response, track, search = '', fields = {} } = {}) {
  const upload = new Element();
  upload.files = [];
  const previews = new Element();
  const uploadStatus = new Element();
  const status = new Element();
  const button = new Element();
  const form = new Element();
  const submissions = [];
  const events = [];
  let resets = 0;
  form.elements = { namedItem: () => null };
  form.querySelector = (selector) => selector.includes('reference_images') ? upload : selector.includes('submit') ? button : null;
  form.reportValidity = () => true;
  form.reset = () => { resets++; upload.files = []; };
  const nodes = { referenceImagePreviews: previews, referenceImageStatus: uploadStatus, formStatus: status };
  const document = {
    querySelector: () => form,
    getElementById: (id) => nodes[id] || null,
    createElement(tag) {
      if (tag === 'canvas') return {
        getContext: () => ({ clearRect() {}, drawImage() {}, fillRect() {} }),
        toBlob(callback, type) { callback(new Blob([new Uint8Array(200)], { type: !webp && type === 'image/webp' ? 'image/png' : type })); }
      };
      return new Element();
    }
  };
  vm.runInNewContext(await readFile('assets/v2/quote-preview.js', 'utf8'), {
    document, URLSearchParams, HTMLInputElement: class {}, Uint8Array,
    URL: { createObjectURL: () => 'blob:test', revokeObjectURL() {} },
    Image: class { async decode() { throw new Error('Invalid image'); } },
    createImageBitmap: async (file) => {
      await decode?.(file);
      return { width: 3000, height: 2000, close() {} };
    },
    btoa: (value) => Buffer.from(value, 'binary').toString('base64'),
    window: {
      HAIBU_QUOTE_CONFIG: { mode: 'live', endpoint: '/api/inquiry', enableReferenceUploads: true },
      location: { search, pathname: '/request-quote/' },
      HAIBU_TRACK: track || ((...args) => events.push(args))
    },
    FormData: class {
      entries() { return [['name', 'QA'], ['email', 'qa@example.com'], ['country', 'US'], ...Object.entries(fields)]; }
      get() { return ''; }
    },
    fetch: async (_url, options) => {
      submissions.push(JSON.parse(options.body));
      return response ? response() : { ok: true, json: async () => ({ ok: true, requestId: '12345678-test' }) };
    }
  });
  return {
    form, previews, uploadStatus, status, button, submissions, events,
    get resets() { return resets; },
    async choose(files) { upload.files = files; await upload.events.change(); },
    async submit() { await form.events.submit({ preventDefault() {} }); },
    remove(index) { previews.children[index].children[2].events.click(); }
  };
}

test('reference images accumulate across selections; removal changes the actual attachments', async () => {
  const f = await fixture();
  await f.choose([reference('a.jpg'), reference('b.png', 100, 'image/png')]);
  await f.choose([reference('c.webp', 100, 'image/webp')]);
  assert.equal(f.previews.children.length, 3);
  f.remove(1);
  assert.equal(f.previews.children.length, 2);
  await f.submit();
  assert.deepEqual(f.submissions[0].attachments.map((item) => item.filename), ['a.jpg', 'c.webp']);
  assert.equal(f.previews.hidden, true);
  assert.equal(f.resets, 1);
  assert.equal(f.events[0][0], 'generate_lead');
});

test('the four-image limit and unsupported types preserve the previous valid selection', async () => {
  const f = await fixture();
  await f.choose(['a', 'b', 'c', 'd'].map((name) => reference(`${name}.jpg`)));
  await f.choose([reference('e.jpg')]);
  assert.match(f.uploadStatus.textContent, /no more than 4/);
  assert.equal(f.previews.children.length, 4);
  f.remove(3);
  await f.choose([reference('bad.svg', 100, 'image/svg+xml')]);
  assert.match(f.uploadStatus.textContent, /JPG, PNG or WebP/);
  await f.submit();
  assert.equal(f.submissions[0].attachments.length, 3);
});

test('mobile WebP encoder fallback sends the actual JPEG type and extension', async () => {
  const f = await fixture({ webp: false });
  await f.choose([reference('camera.png', 900000, 'image/png')]);
  await f.submit();
  assert.equal(f.submissions[0].attachments[0].filename, 'camera.jpg');
  assert.equal(f.submissions[0].attachments[0].contentType, 'image/jpeg');
});

test('late compression cannot overwrite a newer selection or leave stale previews after success', async () => {
  let release;
  let calls = 0;
  const oldDecode = new Promise((resolve) => { release = resolve; });
  const f = await fixture({ decode: async () => { if (++calls === 1) await oldDecode; } });
  const oldSelection = f.choose([reference('a.jpg', 900000)]);
  await f.choose([reference('b.jpg', 900000)]);
  assert.equal(f.previews.children.length, 2);
  await f.submit();
  release();
  await oldSelection;
  assert.equal(f.submissions[0].attachments.length, 2);
  assert.equal(f.previews.children.length, 0);
  assert.equal(f.uploadStatus.textContent, '');
});

test('submission waits for compression and rejects duplicate submits', async () => {
  let release;
  const pending = new Promise((resolve) => { release = resolve; });
  const f = await fixture({ decode: () => pending });
  const selection = f.choose([reference('camera.jpg', 900000)]);
  const first = f.submit();
  await f.submit();
  assert.equal(f.submissions.length, 0);
  release();
  await Promise.all([first, selection]);
  assert.equal(f.submissions.length, 1);
  assert.deepEqual(f.events.map(([name]) => name), ['generate_lead']);
  assert.equal(f.submissions[0].attachments.length, 1);
});

test('rejected delivery retains images for retry and does not emit a conversion', async () => {
  let attempts = 0;
  const f = await fixture({ response: () => ({ ok: ++attempts > 1, json: async () => ({ ok: attempts > 1 }) }) });
  await f.choose([reference('a.jpg')]);
  await f.submit();
  assert.equal(f.resets, 0);
  assert.equal(f.events.length, 0);
  assert.equal(f.previews.children.length, 1);
  assert.equal(f.button.disabled, false);
  await f.submit();
  assert.equal(f.submissions[1].attachments.length, 1);
  assert.deepEqual(f.events.map(([name]) => name), ['generate_lead']);
  for (const [, properties] of f.events) {
    assert.equal(properties.form_name, 'request_quote');
    assert.equal('email' in properties, false);
    assert.equal('name' in properties, false);
  }
});

test('an analytics error cannot turn an accepted inquiry into an apparent failure', async () => {
  const f = await fixture({ track: () => { throw new Error('Analytics unavailable'); } });
  await f.submit();
  assert.equal(f.resets, 1);
  assert.match(f.status.textContent, /sent successfully/);
});

test('invalid optional fields reopen their collapsed section for browser validation', async () => {
  const f = await fixture();
  const details = { open: false };
  f.form.events.invalid({ target: { closest: () => details } });
  assert.equal(details.open, true);
});


test('accepted product inquiries identify SKU, selected bag weight and source without buyer text', async () => {
  const f = await fixture({
    search: '?sku=SLM26529&source=product-detail&landing_page=%2Fproducts%2Fslm26529%2F',
    fields: { sku: 'SLM26529', packaging: '20 g/bag', message: 'Private buyer requirement' }
  });
  await f.submit();
  for (const [, properties] of f.events) {
    assert.equal(properties.product_code, 'SLM26529');
    assert.equal(properties.packing_option, '20 g/bag');
    assert.equal(properties.source_page, '/products/slm26529/');
    assert.equal(JSON.stringify(properties).includes('Private buyer requirement'), false);
  }
});

test('free-form product and packaging input is not forwarded to analytics', async () => {
  const f = await fixture({ fields: { sku: 'buyer@example.com', packaging: 'Call my private number' } });
  await f.submit();
  for (const [, properties] of f.events) {
    assert.equal(properties.product_code, 'other_or_mixed');
    assert.equal(properties.packing_option, 'custom_or_unspecified');
  }
});

test('accepted single products use only published codes and applicable pack labels', async () => {
  const codes = [
    'MA084', 'MA175', 'RW002589', 'RW003012', 'RW21099', 'RW22731', 'RW25453',
    'RW25729', 'RW25935', 'RW25947', 'RW25988', 'RW26006', 'RW26023', 'RW26030',
    'RW26050', 'RW26064', 'RW26065', 'RW26066', 'RW26070', 'RW26410', 'RW26435',
    'RW979', 'SLM10001', 'SLM10008', 'SLM10009', 'SLM10012', 'SLM10014', 'SLM10123',
    'SLM26529', 'YX130', 'YX165', 'YX198', 'YX219', 'YX231', 'YX241',
    'YX247', 'YX251', 'YX252', 'YX265', 'YX3130', 'YX318', 'YX320',
    'YX3318', 'YX3392', 'YX4137', 'YX4138', 'YX421', 'YX625', 'YX693',
  ];
  const catalog = JSON.parse(await readFile(new URL('../assets/v2/product-catalog.json', import.meta.url), 'utf8'));
  const published = new Set(catalog.products.map(product => product.sku));
  for (const sku of codes) {
    assert.ok(published.has(sku), sku);
    const f = await fixture({ fields: { sku, packaging: '500 g/bag' } });
    await f.submit();
    assert.deepEqual(f.events.map(([name]) => name), ['generate_lead']);
    const props = f.events[0][1];
    assert.equal(props.product_code, sku);
    assert.equal(props.packing_option, ['MA084', 'MA175'].includes(sku) ? '500 g/bag' : 'custom_or_unspecified');
  }
});

test('mixed and unknown codes stay private and a suppressed response never counts as a lead', async () => {
  for (const sku of ['RW979, YX4138', 'MA084 private', 'YX0000000']) {
    const f = await fixture({ fields: { sku, packaging: '500 g/bag' } });
    await f.submit();
    assert.equal(f.events[0][1].product_code, 'other_or_mixed');
    assert.equal(f.events[0][1].packing_option, 'custom_or_unspecified');
  }
  const f = await fixture({ fields: { sku: 'MA084' }, response: () => ({ ok: true, json: async () => ({ ok: true, suppressed: true }) }) });
  await f.submit();
  assert.equal(f.events.length, 0);
});

test('buyer changes to the product field override the original link for reporting', async () => {
  for (const [sku, expected] of [['', 'other_or_mixed'], [' rw979 ', 'RW979']]) {
    const f = await fixture({ search: '?product_code=MA084', fields: { sku, packaging: '500 g/bag' } });
    await f.submit();
    assert.equal(f.events.length, 1);
    assert.equal(f.events[0][1].product_code, expected);
    assert.equal(f.events[0][1].has_product_code, Boolean(sku.trim()));
    assert.equal(f.events[0][1].packing_option, 'custom_or_unspecified');
  }
});
