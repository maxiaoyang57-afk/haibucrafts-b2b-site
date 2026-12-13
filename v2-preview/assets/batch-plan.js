(() => {
  const form = document.getElementById('batch-form');
  if (!form) return;
  const { batches, jars, dose, unit, packing } = form.elements;
  const output = form.querySelector('output');
  const status = form.querySelector('.batch-status');
  const format = value => value.toLocaleString('en-US', { maximumFractionDigits: 6 });
  const calculate = () => {
    const grams = unit.value === 'g';
    dose.step = dose.min = grams ? '0.001' : '1';
    dose.inputMode = grams ? 'decimal' : 'numeric';
    status.textContent = '';
    if (![batches, jars, dose].every(input => input.validity.valid)) {
      output.value = grams ? 'Enter your quantities to see the total.' : 'Use whole pieces per jar.';
      return null;
    }
    const count = batches.valueAsNumber * jars.valueAsNumber;
    // Use integer milligrams so fractional grams never become fractional pieces.
    const scale = grams ? 1000 : 1;
    const total = count * Math.round(dose.valueAsNumber * scale) / scale;
    const quantity = grams && total >= 1000 ? format(total / 1000) + ' kg' : format(total) + ' ' + unit.value;
    output.value = format(count) + (count === 1 ? ' jar' : ' jars') + ' · ' + quantity;
    return {
      quantity,
      intended_use: 'Slime jars',
      packaging: packing.value,
      message: 'Please quote add-ins for ' + batches.valueAsNumber + ' batch(es) × ' +
        jars.valueAsNumber + ' jars × ' + dose.valueAsNumber + ' ' + unit.value +
        ' per jar. The estimate is for one material before filling loss. Please confirm MOQ and pack options.'
    };
  };
  form.addEventListener('input', calculate);
  form.addEventListener('change', calculate);
  window.addEventListener('pageshow', calculate);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const brief = calculate();
    if (!brief) return;
    try {
      sessionStorage.setItem('haibu_batch_v1', JSON.stringify(brief));
    } catch {
      status.textContent = 'Tab storage is unavailable. Copy the estimate above into Build a Mixed-SKU Quote.';
      return;
    }
    const target = new URL('/v2-preview/quote/?source=batch-plan', location.origin);
    target.searchParams.set('landing_page', location.pathname);
    try {
      const list = await window.HAIBU_QUOTE_LIST_READY;
      if (list && await list.ready && list.getItems().length) target.searchParams.set('quote_list', '1');
    } catch {
      status.textContent = 'Please review your quote list before continuing.';
      sessionStorage.removeItem('haibu_batch_v1');
      return;
    }
    location.assign(target);
  });
  document.getElementById('batch-plan').hidden = false;
  calculate();
})();
