(function () {
  'use strict';
  const num = n => n.toLocaleString('en-US', {maximumFractionDigits: 1});
  const usd = cents => (cents / 100).toLocaleString('en-US', {style: 'currency', currency: 'USD'});
  const count = (n, unit) => num(n) + ' ' + unit + (n === 1 ? '' : 's');
  function costs([goods, supplies, hours, wage, packed]) {
    const labor = Math.round(Math.round(hours * 10) * Math.round(wage * 100) / 10);
    const limit = Math.round(goods * 100) + Math.round(supplies * 100) + labor;
    const savings = limit - Math.round(packed * 100);
    return 'Break-even delivered price is ' + usd(limit) + '. ' + (savings === 0
      ? 'Both options cost the same for this run.'
      : (savings > 0 ? 'Prepacking' : 'Packing in-house') + ' saves ' + usd(Math.abs(savings)) + ' for this run.');
  }
  function quantities([n, a, b, size]) {
    const unit = 10;
    const line = (qty, label) => {
      const each = Math.round(qty * unit), pack = size * unit;
      const bags = Math.ceil(n * each / pack), left = bags * pack - n * each;
      const text = label + count(bags, 'bag') + ' with ' + num(left / unit) + ' g left. ';
      return {bags, text};
    };
    const A = line(a, 'Fruit needs ');
    const B = line(b, 'Leaves need ');
    const result = count(A.bags + B.bags, 'bag') + ' total. ' + A.text + B.text + 'Ask for ' + num(n * 2) + ' pouches if prepacked.';
    const request = 'Please quote YX053 and YX329 for ' + count(n, 'craft kit') + '. Option A is ' + count(A.bags, 'bag') + ' of fruit and ' + count(B.bags, 'bag') + ' of leaves, each bag weighing ' + num(size) + ' g net. Option B is ' + count(n, 'paired set') + ', each with a ' + num(a) + ' g fruit pouch and a ' + num(b) + ' g leaf pouch. Please confirm pack availability, minimums, fill tolerance, label costs, carton weight and delivery to _____ by _____.';
    return {result, request};
  }
  function setup(root) {
    const quote = root.querySelector('.quote');
    const brief = quote.querySelector('.brief'), copy = quote.querySelector('.cp'), status = quote.querySelector('.status');
    const original = brief.textContent;
    root.querySelectorAll('.calc').forEach(card => {
      const inputs = Array.from(card.querySelectorAll('input')), out = card.querySelector('output');
      const reset = card.querySelector('.reset'), type = card.dataset.type;
      function update() {
        const valid = inputs.every(el => el.value.trim() && el.validity.valid && Number.isFinite(el.valueAsNumber));
        const values = inputs.map(el => el.valueAsNumber);
        if (type === 'cost') {
          out.textContent = valid ? costs(values) : 'Check the highlighted costs and hours.';
          return;
        }
        status.textContent = '';
        copy.disabled = !valid;
        if (!valid) {
          out.textContent = 'Check the highlighted quantities before copying your request.';
          brief.textContent = 'Enter valid quantities above to prepare your request.';
          return;
        }
        const plan = quantities(values);
        out.textContent = plan.result;
        brief.textContent = inputs.every(el => el.value === el.defaultValue) ? original : plan.request;
      }
      inputs.forEach(el => {
        el.required = true;
        el.addEventListener('input', update);
      });
      reset.hidden = false;
      reset.addEventListener('click', () => {
        inputs.forEach(el => { el.value = el.defaultValue; });
        update();
      });
      update();
    });
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      if (copy.disabled) return;
      const text = brief.textContent;
      try {
        await navigator.clipboard.writeText(text);
        if (text === brief.textContent) status.textContent = 'Copied. Paste the sample text into your inquiry and add your details.';
      } catch {
        if (text !== brief.textContent) return;
        const range = document.createRange(), selection = window.getSelection();
        range.selectNodeContents(brief);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Text selected. Use Copy on your device.';
      }
    });
  }
  function start() {
    document.querySelectorAll('.guide-math').forEach(setup);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
})();
