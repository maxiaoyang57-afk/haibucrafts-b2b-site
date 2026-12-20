(() => {
  const form = document.querySelector('[data-quote-form]');
  if (!form) return;

  const config = window.HAIBU_QUOTE_CONFIG || {};
  const liveMode = config.mode === 'live' && config.endpoint === '/api/inquiry';
  const params = new URLSearchParams(window.location.search);
  const quoteListMode = params.get('quote_list') === '1';
  const value = (key, fallback = '') => params.get(key) || fallback;
  const setValue = (name, nextValue) => {
    const field = form.elements.namedItem(name);
    if (field && 'value' in field) {
      const normalizedValue = nextValue || '';
      field.value = normalizedValue;
      if ('defaultValue' in field) field.defaultValue = normalizedValue;
    }
  };

  const contextSource = value('source', 'direct');
  const category = value('category');
  const productCode = value('product_code', value('sku'));
  const productName = value('product');
  const productImage = value('image');
  const contextPage = value('landing_page', '/v2-preview/');
  const storedAttribution = window.HAIBU_ATTRIBUTION && typeof window.HAIBU_ATTRIBUTION === 'object'
    ? window.HAIBU_ATTRIBUTION
    : {};
  const inferredLandingPage =
    storedAttribution.first_landing_page === window.location.pathname &&
    contextPage && contextPage !== window.location.pathname
      ? contextPage
      : (storedAttribution.first_landing_page || contextPage || window.location.pathname);
  const inquiryAttribution = {
    attribution_channel: storedAttribution.attribution_channel || 'Direct',
    attribution_source: storedAttribution.attribution_source || 'direct',
    attribution_medium: storedAttribution.attribution_medium || 'none',
    attribution_campaign: storedAttribution.attribution_campaign || '',
    attribution_content: storedAttribution.attribution_content || '',
    attribution_term: storedAttribution.attribution_term || '',
    first_landing_page: inferredLandingPage,
    first_referrer: storedAttribution.first_referrer || 'Not provided',
    first_visit_at: storedAttribution.first_visit_at || new Date().toISOString(),
    lead_context: contextSource,
    source_page: value('source_page', contextPage),
    product_page: value('product_page', productCode ? contextPage : ''),
    collection: value('collection'),
    article: value('article'),
    product_image: productImage,
    inquiry_page: window.location.pathname
  };
  const landingPage = inquiryAttribution.first_landing_page;

  const ensureHiddenField = (name, id) => {
    let field = document.getElementById(id);
    if (!field) {
      field = document.createElement('input');
      field.type = 'hidden';
      field.name = name;
      field.id = id;
      form.appendChild(field);
    }
    return field;
  };
  ensureHiddenField('attribution_channel', 'channelField');
  ensureHiddenField('attribution_medium', 'mediumField');
  ensureHiddenField('attribution_campaign', 'campaignField');
  ensureHiddenField('attribution_content', 'contentField');
  ensureHiddenField('attribution_term', 'termField');
  ensureHiddenField('first_visit_at', 'firstVisitField');
  ensureHiddenField('lead_context', 'leadContextField');
  ensureHiddenField('source_page', 'sourcePageField');
  ensureHiddenField('product_page', 'productPageField');
  ensureHiddenField('collection', 'collectionField');
  if (!form.elements.namedItem('target_delivery_date')) {
    const quantityField = form.elements.namedItem('quantity');
    const quantityLabel = quantityField?.closest('label');
    const deliveryLabel = document.createElement('label');
    deliveryLabel.innerHTML = 'Target Arrival Date <span class="field-optional">(optional)</span><input name="target_delivery_date" type="date">';
    quantityLabel?.insertAdjacentElement('afterend', deliveryLabel);
  }

  // Product prefills run once; history restoration and later edits (including clears) win.
  const setInitialPrefill = (name, nextValue) => {
    const field = form.elements.namedItem(name);
    if (field && !field.value) setValue(name, nextValue);
  };
  // Consume a planner estimate once, in the originating tab only.
  if (contextSource === 'batch-plan') {
    try {
      const brief = JSON.parse(sessionStorage.getItem('haibu_batch_v1') || 'null');
      if (brief) {
        sessionStorage.removeItem('haibu_batch_v1');
        for (const key of ['quantity', 'intended_use', 'packaging', 'message']) {
          const input = form.elements.namedItem(key);
          if (input && !input.value && typeof brief[key] === 'string') input.value = brief[key];
        }
      }
    } catch { /* The normal inquiry remains usable without storage. */ }
  }
  // Keep shipping notes in the current tab, never in tracking URLs.
  const seasonalKey = 'haibu_seasonal_v1';
  let seasonalDraft = null;
  if (quoteListMode) {
    window.HAIBU_QUOTE_LIST_READY?.then(async list => {
      if (!list || !await list.ready) return;
      const draft = JSON.parse(sessionStorage.getItem(seasonalKey) || 'null');
      if (!draft || !Array.isArray(draft.lines)) return;
      const selected = new Set(list.getItems().map(item => item.sku));
      const matching = draft.lines.filter(line => selected.has(line.sku));
      if (!matching.length) return;
      seasonalDraft = draft;
      // Do not change defaultValue: a successful submission must clear these fields.
      const fill = (key, value) => {
        const input = form.elements.namedItem(key);
        if (input && !input.value && typeof value === 'string') input.value = value;
      };
      fill('country', draft.country);
      fill('target_delivery_date', draft.arrival);
      const originalLines = matching.filter(line => line.date).map(line => ({
        sku: line.sku, text: line.sku + ' (' + line.theme + ') target arrival: ' + line.date
      }));
      const message = form.elements.namedItem('message');
      if (!message || message.value) return;
      fill('message', [
        'Please quote my seasonal selection and confirm MOQ, packing and delivery.',
        ...originalLines.map(line => line.text),
        draft.notes
      ].filter(Boolean).join('\n'));
      // Remove generated date rows for deleted products without overwriting buyer edits.
      form.addEventListener('haibu:quote-items', event => {
        if (!seasonalDraft) return;
        const removed = originalLines.filter(line => !event.detail.includes(line.sku));
        if (!removed.length) return;
        message.value = message.value.split('\n').filter(text => !removed.some(line => line.text === text)).join('\n');
      });
    }).catch(() => { /* Standard quote entry remains available without tab storage. */ });
  }
  const applyQuoteAttribution = () => {
    Object.entries(inquiryAttribution).forEach(([name, nextValue]) => setValue(name, nextValue));
    if (form.dataset) {
      form.dataset.attributionPayload = JSON.stringify(inquiryAttribution);
      form.dataset.attributionReady = 'true';
    }
  };

  if (!quoteListMode) {
    const destination = value('destination');
    if (['United States', 'Australia', 'Canada', 'United Kingdom'].includes(destination)) {
      setInitialPrefill('country', destination);
    }
    setInitialPrefill('sku', productCode);
    setInitialPrefill('product', productName);
    const pack = value('packaging');
    const standardSequinPack = contextSource === 'product-detail'
      && (productCode === 'MA084' || productCode === 'MA175')
      && form.elements.namedItem('sku')?.value === productCode
      && pack === '500 g/bag';
    if (standardSequinPack || /^(5|10|20|30|50) g\/bag$/.test(pack)) setInitialPrefill('packaging', pack);
  }
  applyQuoteAttribution();
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('load', applyQuoteAttribution, { once: true });
    window.addEventListener('pageshow', applyQuoteAttribution);
  }
  if (typeof window.setTimeout === 'function') window.setTimeout(applyQuoteAttribution, 250);

  const categoryField = document.getElementById('categoryField');
  if (categoryField && category && [...categoryField.options].some((option) => option.value === category)) {
    categoryField.value = category;
  }

  const quoteContext = document.getElementById('quoteContext');
  const selectedProduct = document.getElementById('selectedProduct');
  if (quoteContext && selectedProduct) {
    // The visible summary follows the fields the buyer will actually submit,
    // including edits, clears and values restored by browser Back.
    const syncProductContext = () => {
      const current = ['sku', 'product'].map(name => String(form.elements.namedItem(name)?.value || '').trim());
      selectedProduct.textContent = current.filter(Boolean).join(' — ');
      quoteContext.hidden = quoteListMode || !selectedProduct.textContent;
    };
    form.addEventListener('input', syncProductContext);
    form.addEventListener('change', syncProductContext);
    form.addEventListener('reset', () => {
      if (typeof window.setTimeout === 'function') window.setTimeout(syncProductContext, 0);
    });
    if (typeof window.addEventListener === 'function') window.addEventListener('pageshow', syncProductContext);
    syncProductContext();
  }

  const upload = form.querySelector('input[type="file"][name="reference_images"]');
  const uploadStatus = document.getElementById('referenceImageStatus');
  const uploadPreviews = document.getElementById('referenceImagePreviews');
  const maxReferenceImages = Number(config.maxReferenceImages || 4);
  const allowedImageTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
  const targetImageBytes = 650000;
  const maxTotalImageBytes = 2800000;
  let preparedReferenceImages = [];
  let selectedReferenceFiles = [];
  let imageSelectionVersion = 0;
  let preparationPromise = Promise.resolve([]);
  let isSubmitting = false;
  let previewUrls = [];
  const honeypot = form.elements.namedItem('_company_fax');
  if (honeypot instanceof HTMLInputElement) {
    honeypot.value = '';
    honeypot.autocomplete = 'new-password';
    honeypot.readOnly = true;
  }
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.textContent = liveMode ? 'Send My Request' : 'Validate My Request';
  const idleSubmitText = submitButton?.textContent || 'Send My Request';
  if (upload) upload.disabled = config.enableReferenceUploads !== true;

  const fileSignature = (file) => [file.name, file.type, file.size, file.lastModified].join(':');

  const setUploadStatus = (message, state = '') => {
    if (!uploadStatus) return;
    uploadStatus.textContent = message;
    if (state) uploadStatus.dataset.state = state;
    else delete uploadStatus.dataset.state;
  };

  const clearImagePreviews = () => {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    previewUrls = [];
    if (!uploadPreviews) return;
    uploadPreviews.replaceChildren();
    uploadPreviews.hidden = true;
  };

  const formatFileSize = (bytes) => bytes < 1000000
    ? `${Math.max(1, Math.round(bytes / 1000))} KB`
    : `${(bytes / 1000000).toFixed(1)} MB`;

  const renderImagePreviews = (images) => {
    clearImagePreviews();
    if (!uploadPreviews || !images.length) return;
    images.forEach((image, index) => {
      const figure = document.createElement('figure');
      const preview = document.createElement('img');
      const caption = document.createElement('figcaption');
      const remove = document.createElement('button');
      const url = URL.createObjectURL(image.blob);
      previewUrls.push(url);
      preview.src = url;
      preview.alt = `Reference image ${index + 1}: ${image.filename}`;
      caption.textContent = `${image.filename} · ${formatFileSize(image.blob.size)}`;
      remove.type = 'button';
      remove.className = 'upload-remove';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', `Remove reference image ${index + 1}: ${image.filename}`);
      remove.addEventListener('click', () => {
        if (isSubmitting) return;
        selectedReferenceFiles.splice(index, 1);
        preparedReferenceImages.splice(index, 1);
        preparationPromise = Promise.resolve(preparedReferenceImages);
        renderImagePreviews(preparedReferenceImages);
        showReadyStatus(preparedReferenceImages);
        upload?.focus();
      });
      figure.append(preview, caption, remove);
      uploadPreviews.appendChild(figure);
    });
    uploadPreviews.hidden = false;
  };

  const canvasToBlob = (canvas, type, quality) => new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('One reference image could not be optimized.'));
    }, type, quality);
  });

  const loadImageSource = async (file) => {
    if (typeof createImageBitmap === 'function') {
      try { return await createImageBitmap(file); } catch { /* Try the image decoder below. */ }
    }
    const objectUrl = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.decoding = 'async';
      image.src = objectUrl;
      await image.decode();
      return image;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const optimizeReferenceImage = async (file) => {
    if (!allowedImageTypes.has(file.type)) {
      throw new Error('Reference images must be JPG, PNG or WebP files.');
    }
    const image = await loadImageSource(file);
    try {
      const sourceWidth = image.width || image.naturalWidth;
      const sourceHeight = image.height || image.naturalHeight;
      if (!sourceWidth || !sourceHeight) throw new Error(`Could not read ${file.name}.`);
      if (file.size <= targetImageBytes) {
        return { blob: file, filename: file.name, contentType: file.type };
      }

      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Image optimization is unavailable in this browser.');

      const attempts = [
        { maxDimension: 1600, quality: 0.82 },
        { maxDimension: 1400, quality: 0.76 },
        { maxDimension: 1200, quality: 0.70 },
        { maxDimension: 1000, quality: 0.64 }
      ];
      let optimized;
      for (const attempt of attempts) {
        const scale = Math.min(1, attempt.maxDimension / Math.max(sourceWidth, sourceHeight));
        canvas.width = Math.max(1, Math.round(sourceWidth * scale));
        canvas.height = Math.max(1, Math.round(sourceHeight * scale));
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        optimized = await canvasToBlob(canvas, 'image/webp', attempt.quality);
        // Some mobile browsers return PNG when WebP encoding is unsupported.
        if (optimized.type !== 'image/webp') {
          context.fillStyle = '#fff';
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          optimized = await canvasToBlob(canvas, 'image/jpeg', attempt.quality);
        }
        if (optimized.size <= targetImageBytes) break;
      }
      if (!optimized || optimized.size > 799997 || !allowedImageTypes.has(optimized.type)) {
        throw new Error(`${file.name} is still too large after optimization. Please choose a smaller image.`);
      }
      const baseName = file.name.replace(/\.[^.]+$/, '') || 'reference-image';
      const extension = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }[optimized.type];
      return { blob: optimized, filename: `${baseName}.${extension}`, contentType: optimized.type };
    } finally {
      if (typeof image.close === 'function') image.close();
    }
  };

  const showReadyStatus = (images) => {
    const totalBytes = images.reduce((sum, image) => sum + image.blob.size, 0);
    setUploadStatus(images.length ? `${images.length} image${images.length === 1 ? '' : 's'} ready · ${formatFileSize(totalBytes)} after optimization.` : '', images.length ? 'ready' : '');
  };

  const prepareReferenceImages = async (files, version) => {
    if (!files.length) {
      setUploadStatus('');
      return [];
    }

    setUploadStatus('Optimizing selected images…', 'working');
    const prepared = [];
    for (const file of files) {
      prepared.push(await optimizeReferenceImage(file));
      if (version !== imageSelectionVersion) return [];
    }
    const totalBytes = prepared.reduce((sum, image) => sum + image.blob.size, 0);
    if (totalBytes > maxTotalImageBytes) {
      throw new Error('Reference images are still too large together. Please remove one image.');
    }
    preparedReferenceImages = prepared;
    renderImagePreviews(prepared);
    showReadyStatus(prepared);
    return preparedReferenceImages;
  };

  if (upload) {
    upload.addEventListener('change', async () => {
      if (isSubmitting || upload.disabled) return;
      const additions = [...upload.files];
      upload.value = '';
      if (!additions.length) return;
      const files = [...new Map([...selectedReferenceFiles, ...additions].map((file) => [fileSignature(file), file])).values()];
      if (files.length > maxReferenceImages) {
        setUploadStatus(`Please attach no more than ${maxReferenceImages} reference images. Your previous selection is unchanged.`, 'error');
        return;
      }
      if (additions.some((file) => !allowedImageTypes.has(file.type))) {
        setUploadStatus('Reference images must be JPG, PNG or WebP files. Your previous selection is unchanged.', 'error');
        return;
      }
      selectedReferenceFiles = files;
      const version = ++imageSelectionVersion;
      preparedReferenceImages = [];
      clearImagePreviews();
      preparationPromise = prepareReferenceImages(files, version);
      try {
        await preparationPromise;
      } catch (error) {
        if (version !== imageSelectionVersion) return;
        selectedReferenceFiles = [];
        preparationPromise = Promise.resolve([]);
        clearImagePreviews();
        const message = error instanceof Error ? error.message : 'These images could not be prepared.';
        setUploadStatus(`${message} No images are attached. Please choose your reference images again.`, 'error');
      }
    });
  }

  const arrayBufferToBase64 = (buffer) => {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    const chunkSize = 0x8000;
    for (let index = 0; index < bytes.length; index += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
    }
    return btoa(binary);
  };

  const fileToAttachment = async (image) => ({
    filename: image.filename,
    contentType: image.contentType,
    content: arrayBufferToBase64(await image.blob.arrayBuffer())
  });

  form.addEventListener('invalid', (event) => {
    const details = event.target.closest('details');
    if (details) details.open = true;
  }, true);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    const status = document.getElementById('formStatus');
    if (!form.reportValidity()) return;

    if (!liveMode) {
      if (status) status.textContent = 'Validation passed — inquiry sending remains disabled in this release candidate.';
      return;
    }

    isSubmitting = true;
    if (upload) upload.disabled = true;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
    }
    form.setAttribute('aria-busy', 'true');
    if (status) status.textContent = 'Sending inquiry…';

    try {
      let quoteList = null;
      let quoteItems = [];
      if (quoteListMode) {
        quoteList = await window.HAIBU_QUOTE_LIST_READY;
        if (!quoteList || !await quoteList.ready) throw new Error('Your quote list could not load. Please reload before sending.');
        quoteItems = quoteList.getItems();
      }
      const listControls = quoteListMode ? [...form.querySelectorAll('.quote-list-panel input, .quote-list-panel button')] : [];
      listControls.forEach(control => { control.disabled = true; });
      const formData = new FormData(form);
      const fields = {};
      for (const [key, entryValue] of formData.entries()) {
        if (key === 'reference_images' || key === '_company_fax' || typeof entryValue !== 'string') continue;
        fields[key] = entryValue;
      }
      Object.assign(fields, inquiryAttribution);
      if (quoteListMode) fields.lead_context = 'quote-list';
      const optimizedImages = await preparationPromise;
      const attachments = await Promise.all(optimizedImages.map(fileToAttachment));
      const response = await fetch(config.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          fields,
          attachments,
          quoteItems,
          _company_fax: String(formData.get('_company_fax') || '')
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.ok !== true) throw new Error(payload.message || 'Inquiry could not be sent.');
      try {
        if (payload.suppressed !== true && typeof window.HAIBU_TRACK === 'function') {
          // Never pass arbitrary buyer-entered product names or packing instructions to analytics.
          const knownCodes = new Set([
            'MA084', 'MA175', 'RW002589', 'RW003012', 'RW21099', 'RW22731', 'RW25453',
            'RW25729', 'RW25935', 'RW25947', 'RW25988', 'RW26006', 'RW26023', 'RW26030',
            'RW26050', 'RW26064', 'RW26065', 'RW26066', 'RW26070', 'RW26410', 'RW26435',
            'RW979', 'SLM10001', 'SLM10008', 'SLM10009', 'SLM10012', 'SLM10014', 'SLM10123',
            'SLM26529', 'YX130', 'YX165', 'YX198', 'YX219', 'YX231', 'YX241',
            'YX247', 'YX251', 'YX252', 'YX265', 'YX3130', 'YX318', 'YX320',
            'YX3318', 'YX3392', 'YX4137', 'YX4138', 'YX421', 'YX625', 'YX693',
          ]);
          const code = String(fields.sku ?? productCode ?? '').trim().toUpperCase();
          const singleCode = !quoteListMode && knownCodes.has(code) ? code : 'other_or_mixed';
          const sequinBag = (singleCode === 'MA084' || singleCode === 'MA175') && fields.packaging === '500 g/bag';
          const leadEventProperties = {
            source: String(fields.attribution_source || inquiryAttribution.attribution_source).slice(0, 80),
            channel: String(fields.attribution_channel || inquiryAttribution.attribution_channel).slice(0, 80),
            context: String(fields.lead_context || contextSource).slice(0, 80),
            category: String(fields.category || category || 'unspecified').slice(0, 80),
            landing_page: String(fields.first_landing_page || landingPage).slice(0, 180),
            has_product_code: Boolean(code),
            product_code: singleCode,
            packing_option: sequinBag || /^(5|10|20|30|50) g\/bag$/.test(String(fields.packaging || ''))
              ? String(fields.packaging) : 'custom_or_unspecified',
            source_page: String(inquiryAttribution.source_page || '').split(/[?#]/)[0].slice(0, 180),
            quote_item_count: quoteItems.length,
            form_name: 'request_quote',
            lead_type: 'wholesale_inquiry',
            lead_status: 'accepted'
          };
          // One accepted server response must create exactly one GA4 lead conversion.
          window.HAIBU_TRACK('generate_lead', leadEventProperties);
        }
      } catch { /* Analytics must not turn an accepted inquiry into a failure. */ }
      form.reset();
      if (seasonalDraft) {
        try { sessionStorage.removeItem(seasonalKey); } catch { /* Already delivered. */ }
        seasonalDraft = null;
      }
      if (quoteList && quoteItems.length) {
        try { quoteList.complete(quoteItems); } catch { /* Delivery already succeeded; never invite an accidental duplicate retry. */ }
      }
      imageSelectionVersion += 1;
      selectedReferenceFiles = [];
      preparedReferenceImages = [];
      preparationPromise = Promise.resolve([]);
      clearImagePreviews();
      setUploadStatus('');
      if (status) {
        const reference = typeof payload.requestId === 'string' ? payload.requestId.slice(0, 8) : '';
        status.textContent = `Inquiry sent successfully. Our team will review your request and use your selected reply method.${reference ? ` Reference: ${reference}.` : ''}`;
      }
    } catch (error) {
      if (status) status.textContent = error instanceof Error ? error.message : 'Inquiry could not be sent.';
    } finally {
      isSubmitting = false;
      if (quoteListMode) form.querySelectorAll('.quote-list-panel input, .quote-list-panel button').forEach(control => { control.disabled = false; });
      if (upload) upload.disabled = config.enableReferenceUploads !== true;
      form.removeAttribute('aria-busy');
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = idleSubmitText;
      }
    }
  });
})();
