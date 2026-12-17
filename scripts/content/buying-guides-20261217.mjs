// Only the two guides below include these local styles and controls.
const styles = `.guide-math *{box-sizing:border-box}
.guide-math{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,"PingFang SC","Microsoft YaHei",sans-serif;color:#20273a;background:white;font-size:17px;line-height:1.68}
.guide-math,.guide-math figure,.guide-math h1,.guide-math h2,.guide-math h3,.guide-math p,.guide-math ul,.guide-math ol{margin:0}
.guide-math{--brand:#5543b1;--bright:#7864d9;--tint:#f4f3fb;--dusk:#2b2359;--ink:#182136;--link:#5142a2;--soft:#eeebfc;--edge:#e2e2f4;--head:Inter,Arial,sans-serif;--r:13px}
.guide-math{color:var(--ink);background:white;scroll-margin-top:68px;--pale:#63687a}
.guide-math a{color:var(--link);text-underline-offset:4px;text-decoration-thickness:1.2px}
.guide-math a:hover{text-decoration-thickness:2px}
.guide-math a:focus-visible,.guide-math button:focus-visible,.guide-math summary:focus-visible,.guide-math input:focus-visible{outline:3px solid #cc7200;outline-offset:4px}
.guide-math h1,.guide-math h2,.guide-math h3{line-height:1.17;text-wrap:balance}
.guide-math h1{font-size:clamp(2.05rem,4.2vw,3.3rem);letter-spacing:-.045em;margin:17px 0 20px;font-family:var(--head)}
.guide-math h1,.guide-math h2{font-weight:780}
.guide-math h2{font-size:clamp(1.55rem,3.2vw,2.1rem);letter-spacing:-.035em;margin:54px 0 17px;font-family:var(--head)}
.guide-math h3{font-size:1.18rem;margin:27px 0 10px;letter-spacing:-.018em}
.guide-math p+p{margin-top:15px}
.guide-math [id]{scroll-margin-top:92px}
.guide-math .gdm-frame{width:min(1120px,91%);margin:auto}
.guide-math a.gdm-btn,.guide-math button{font:inherit;cursor:pointer;line-height:1.35}
.guide-math a.gdm-btn{color:white;background:var(--brand);font-size:.88rem;border-radius:40px;padding:13px 22px;display:inline-block;font-weight:700;text-decoration:none;text-align:center}
.guide-math a.gdm-btn{border-radius:9px}
.guide-math a.gdm-btn:hover{filter:brightness(.9)}
.guide-math .gdm-hero{position:relative;padding:44px 0 39px;display:grid;grid-template-columns:1.18fr 1fr;align-items:center;gap:48px}
.guide-math .gdm-hero .gdm-cap,.guide-math .quote .gdm-cap{font-weight:750;font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;color:var(--brand)}
.guide-math .gdm-hero p{font-size:1.15rem;line-height:1.57;color:#454853;max-width:52ch}
.guide-math .gdm-drawing{width:100%;height:auto;display:block}
.guide-math .gdm-by{font-size:.8rem;color:var(--pale);margin-top:22px;line-height:1.6}
.guide-math .gdm-by b{color:var(--ink)}
.guide-math figcaption{margin-top:9px;color:var(--pale);font-size:.78rem;line-height:1.45;text-align:center}
.guide-math .gdm-toc{display:flex;flex-wrap:wrap;gap:12px 29px;justify-content:center;align-items:center;font-size:.86rem;line-height:1.4;font-weight:680;padding:17px 24px;background:var(--tint);border-radius:var(--r)}
.guide-math .gdm-toc a{color:var(--brand);text-decoration:none}
.guide-math .gdm-toc a:hover,.guide-math .gdm-more a:hover,.guide-math .gdm-product:hover b{text-decoration:underline}
.guide-math .gdm-toc a span{font-size:.76rem;font-variant-numeric:tabular-nums;margin-right:6px;color:var(--pale);font-weight:550}
.guide-math .gdm-copy{width:min(785px,90%);margin:44px auto 0;padding-bottom:55px;overflow-wrap:break-word}
.guide-math .gdm-copy p,.guide-math .gdm-copy li{color:#363d4e}
.guide-math .gdm-copy strong{color:var(--ink)}
.guide-math .gdm-copy .gdm-lead{font-size:1.2rem;line-height:1.55;border-left:4px solid var(--bright);padding:0 0 0 22px;font-weight:560;color:var(--ink)}
.guide-math .gdm-table{margin:23px 0}
.guide-math table{border-spacing:0;width:100%;border:1px solid var(--edge);border-radius:var(--r);overflow:hidden;font-variant-numeric:tabular-nums;font-size:.94rem;line-height:1.47}
.guide-math caption{font-size:.85rem;font-weight:700;text-align:left;color:var(--brand);padding-bottom:10px}
.guide-math th,.guide-math td{text-align:left;vertical-align:top;padding:16px 15px}
.guide-math th{font-weight:670}
.guide-math tbody tr+tr>*{border-top:1px solid var(--edge)}
.guide-math thead th{color:#fff;background:var(--dusk);font-size:.87rem}
.guide-math tbody tr:nth-child(even){background:var(--tint)}
.guide-math tbody th{min-width:130px}
.guide-math .gdm-products{display:grid;gap:20px;margin:26px auto;grid-template-columns:repeat(3,minmax(0,1fr))}
.guide-math .gdm-products.c2{grid-template-columns:repeat(2,minmax(0,1fr));max-width:660px}
.guide-math .gdm-product{text-decoration:none;display:block;line-height:1.46;min-width:0}
.guide-math .gdm-product b{display:block;font-size:.94rem;margin-top:11px}
.guide-math .gdm-product small,.guide-math .calc small{color:var(--pale);display:block;font-size:.83rem;margin-top:4px;line-height:1.5}
.guide-math .gdm-photo{background:var(--tint);width:100%;aspect-ratio:1;position:relative;display:grid;place-items:center;overflow:hidden;border:1px solid var(--edge);border-radius:var(--r)}
.guide-math .gdm-photo img{width:100%;height:100%;position:absolute;inset:0;object-fit:contain;background:white}
.guide-math .gdm-wait{text-align:center;display:block;color:var(--brand);font-weight:650;padding:6px}
.guide-math .gdm-wait small{font-weight:450}
.guide-math ol{padding-left:1.35em;margin-top:22px}
.guide-math li{padding-left:8px;margin-bottom:14px}
.guide-math li::marker{color:var(--brand);font-weight:800}
.guide-math .gdm-notebox,.guide-math .calc{margin:25px 0;background:var(--soft);padding:25px 28px;border-radius:var(--r)}
.guide-math .gdm-notebox h3,.guide-math .calc h3{margin-top:0;font-size:1.14rem;line-height:1.29}
.guide-math .gdm-notebox h3{color:var(--link)}
.guide-math .calc{background:var(--tint);border:1px solid var(--edge)}
.guide-math .fields{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(127px,1fr));margin:19px 0 16px}
.guide-math label{font-size:.79rem;font-weight:650;color:#43465a;line-height:1.28;display:flex;flex-direction:column;justify-content:space-between;row-gap:6px}
.guide-math input{width:100%;display:block;color:var(--ink);font-size:1.05rem;line-height:1.45;padding:9px 10px;background:white;border:1px solid #adb3c4;border-radius:8px}
.guide-math input:invalid{border-color:#bb2840}
.guide-math output{display:block;font-weight:650;color:var(--dusk);line-height:1.6;padding:10px 0}
.guide-math button{background:none;border:0;font-weight:620;font-size:.85rem}
.guide-math .reset{padding:10px 0 0;color:var(--brand);text-decoration:underline;text-underline-offset:4px}
.guide-math .gdm-faq{margin-top:42px;border-top:1px solid var(--edge)}
.guide-math .gdm-faq h2{margin-top:36px}
.guide-math .gdm-faq h3{font-size:1.09rem;line-height:1.35}
.guide-math .quote{margin:47px 0 30px;background:var(--dusk);color:white;padding:33px;border-radius:var(--r)}
.guide-math .quote .gdm-cap{color:#f3d7e4}
.guide-math .quote .gdm-cap{color:#d6d1ff}
.guide-math .quote h2{margin:11px 0 17px}
.guide-math .quote .brief{line-height:1.65;font-size:1rem;color:white}
.guide-math .gdm-actions{display:flex;align-items:center;flex-wrap:wrap;gap:14px 18px;margin-top:23px}
.guide-math .gdm-actions .gdm-btn{background:white;color:var(--dusk)}
.guide-math .cp{color:white;border-bottom:1px solid #ffffff96;padding:4px 0}
.guide-math .status{display:block;color:white;font-size:.83rem}
.guide-math .status:not(:empty){margin-top:13px}
.guide-math .gdm-more h2{font-size:1.45rem;margin-top:40px}
.guide-math .gdm-more a{display:flex;justify-content:space-between;gap:14px;align-items:center;border-top:1px solid var(--edge);padding:15px 2px;text-decoration:none;font-size:.98rem}
.guide-math .gdm-more a:last-child{border-bottom:1px solid var(--edge)}

@media(max-width:960px){
.guide-math .gdm-hero{gap:30px;grid-template-columns:1.1fr 1fr}
.guide-math .fields{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:760px){
.guide-math{font-size:16px}
.guide-math .gdm-hero{display:flex;flex-direction:column;align-items:stretch;gap:24px;padding:30px 0 23px}
.guide-math .gdm-hero p{max-width:none;font-size:1.08rem}
.guide-math .gdm-hero figure{max-width:440px;width:100%;align-self:center}
.guide-math h1{font-size:clamp(2rem,7.3vw,2.7rem);margin:12px 0 16px}
.guide-math h2{margin-top:40px}
.guide-math .gdm-copy{margin-top:30px}
.guide-math .gdm-copy .gdm-lead{padding-left:16px;font-size:1.12rem}
.guide-math .gdm-toc{display:grid;grid-template-columns:1fr 1fr;text-align:left;padding:16px 17px;gap:13px;font-size:.8rem}
.guide-math .gdm-toc span{display:none}
.guide-math .gdm-notebox,.guide-math .calc,.guide-math .quote{padding:22px 19px}
.guide-math .gdm-products{gap:12px}
.guide-math .gdm-product b{font-size:.9rem}
.guide-math{scroll-margin-top:78px}
.guide-math [id]{scroll-margin-top:91px}
}
@media(max-width:560px){
.guide-math .gdm-products.c3{grid-template-columns:1fr}
.guide-math .gdm-products.c3 .gdm-product{display:grid;grid-template-columns:93px 1fr;align-items:center;gap:3px 15px}
.guide-math .gdm-products.c3 .gdm-photo{grid-row:1 / span 2}
.guide-math .gdm-products.c3 .gdm-product b{align-self:end;margin:0}
.guide-math .gdm-products.c3 .gdm-product small{align-self:start}
.guide-math table,.guide-math tbody,.guide-math tr,.guide-math th,.guide-math td,.guide-math caption{display:block}
.guide-math thead{position:absolute;left:-10000px;height:1px;width:1px;overflow:hidden}
.guide-math table{border:0;border-radius:0}
.guide-math caption{font-size:.91rem}
.guide-math tbody tr{margin-bottom:12px;border:1px solid var(--edge);border-radius:12px;overflow:hidden}
.guide-math tbody th{background:var(--dusk);padding:11px 14px;color:white}
.guide-math tbody th a{color:white}
.guide-math tbody td{background:white;padding:10px 14px;display:grid;grid-template-columns:31% 1fr;gap:10px}
.guide-math tbody tr td+td{border-top:1px solid var(--edge)}
.guide-math td:before{content:attr(data-title);font-weight:650;font-size:.81rem;color:var(--brand)}
.guide-math .gdm-actions{align-items:flex-start;flex-direction:column}
.guide-math .gdm-copy{padding-bottom:35px}
}

.guide-math .gdm-hero,.guide-math .gdm-products,.guide-math .gdm-toc{box-sizing:border-box}
.guide-math .cp:disabled{opacity:.6;cursor:not-allowed}
.guide-math [hidden]{display:none!important}
.guide-math .math-crumb{padding-top:24px;font-size:14px}
.guide-math .gdm-btn{display:inline-flex;align-items:center;justify-content:center}
.guide-math .gdm-copy{margin-top:30px}
.guide-math .gdm-copy a:not(.gdm-btn):not(.gdm-product){text-decoration:underline}
.guide-math .gdm-hero h1{overflow-wrap:anywhere}
.guide-math .calc label{display:flex}
.guide-math .gdm-hero figure{min-width:0}
.guide-math .gdm-copy [id]{scroll-margin-top:112px}`;

const controls = `(function () {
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
})();`;

export const buyingGuides = [
  {
    slug: "sequin-size-chart-shaker-cards",
    category: "Shaker Card Fillers",
    title: "Sequin Size Chart for Shaker Cards",
    seoTitle: "Sequin Size Chart for Shaker Card Fillers | HAIBUCRAFT",
    description: "Compare 4 mm stars, 4–6 mm rounds and 8 mm stars against a narrow shaker channel. Test the sealed card for blocked turns, sticking and crowding.",
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    scopeReview: false,
    inquirySource: "sequin-size-chart",
    inquiryCategory: "sequins-glitter-confetti",
    sections: [],
    image: {"src": "/assets/images/products/batch-2026-10-18-supplement/ma059/ma059-rainbow-star-glitter-confetti-01.jpg"},
    guideBody: (quoteHref) => `<article class="guide-math" aria-labelledby="title2">
    <nav class="gdm-frame math-crumb" aria-label="Breadcrumb"><div class="breadcrumbs"><a href="/v2-preview/">Home</a> / <a href="/v2-preview/blog/">Blog</a> / Sequin Size Chart for Shaker Cards</div></nav><header class="gdm-frame gdm-hero"><div><span class="gdm-cap">Shaker card supplies</span><h1 id="title2">Sequin Size Chart for Shaker Cards</h1><p>Before you order shaker card fillers, find the narrowest turn inside the window. A 6 mm round can sit comfortably in a large window and still get stranded at a 5 mm opening.</p><div class="gdm-by blog-authorship">By <b><a href="/v2-preview/about/editorial-policy/">HAIBUCRAFT Buyer Resources</a></b> &nbsp; · &nbsp; 4 min read &nbsp; · &nbsp; <time datetime="2026-12-17">December 17, 2026</time></div></div><figure><svg class="gdm-drawing" role="img" aria-label="A 4 mm disc in a 5 mm gap has 1 mm total clearance. A 6 mm disc cannot pass flat." xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 316"><rect x="0" y="0" width="440" height="316" rx="22" fill="#ebe9fb" opacity="1"/><text x="220" y="35" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#51408b" text-anchor="middle">5 mm CHANNEL</text><rect x="33" y="88" width="28" height="142" rx="4" fill="#b7afe6" opacity="1"/><rect x="171" y="88" width="28" height="142" rx="4" fill="#b7afe6" opacity="1"/><path d="M61 65 v16 m0 -8 h110 m0 -8 v16" fill="none" stroke="#51408b" stroke-width="1.6"/><text x="116" y="64" font-family="Arial, sans-serif" font-size="14" font-weight="600" fill="#222941" text-anchor="middle">5 mm</text><circle cx="116" cy="158" r="44" fill="#288674" fill-opacity="0.84" stroke="#288674" stroke-width="2"/><text x="116" y="164" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="white" text-anchor="middle">4 mm</text><text x="116" y="258" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#222941" text-anchor="middle">1 mm to spare</text><rect x="241" y="88" width="28" height="142" rx="4" fill="#b7afe6" opacity="1"/><rect x="379" y="88" width="28" height="142" rx="4" fill="#b7afe6" opacity="1"/><path d="M269 65 v16 m0 -8 h110 m0 -8 v16" fill="none" stroke="#51408b" stroke-width="1.6"/><text x="324" y="64" font-family="Arial, sans-serif" font-size="14" font-weight="600" fill="#222941" text-anchor="middle">5 mm</text><circle cx="324" cy="158" r="66" fill="#cb4b6e" fill-opacity="0.84" stroke="#cb4b6e" stroke-width="2"/><text x="324" y="164" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="white" text-anchor="middle">6 mm</text><text x="324" y="258" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#222941" text-anchor="middle">1 mm too wide</text><text x="220" y="293" font-family="Arial, sans-serif" font-size="15" font-weight="500" fill="#222941" text-anchor="middle">Flat discs viewed from above</text></svg><figcaption>Size comparison only. Use a ruler on the actual sample.</figcaption></figure></header>
    <nav class="gdm-frame gdm-toc" aria-label="In this article"><a href="#s2-1"><span>01</span>Size chart</a><a href="#s2-2"><span>02</span>Test a 5 mm channel</a><a href="#s2-3"><span>03</span>Fix a jam</a><a href="#q2">Sample request ↓</a></nav>
    <div class="gdm-copy">
<p class="gdm-lead">For free movement, compare the widest part of the sequin with the narrowest passage. Then check the sequin’s profile against the space between the backing and the sealed window.</p>
<h2 id="s2-1">Which sequin sizes should you sample?</h2>
<p>Picture a snow-globe card with a narrow neck between two clear areas. Start with a ruler or calipers at that neck. Measure the opening left by the foam and adhesive, even if the artwork shows a wider gap.</p>
<div class="gdm-table"><table><caption>Sequin size chart for a 5 mm passage</caption><thead><tr><th scope="col">Filler</th><th scope="col">Listed size</th><th scope="col">What to try in a 5 mm passage</th></tr></thead><tbody><tr><th scope="row"><a href="/v2-preview/products/sequins-glitter-confetti/ma059-rainbow-star-glitter-confetti/">MA059 · Four-point stars</a></th><td data-title="Listed size">4 mm</td><td data-title="What to try in a 5 mm passage">Test first. Check the longest tip-to-tip span and see whether points catch at the corners.</td></tr><tr><th scope="row">MA274 · Mixed rounds</th><td data-title="Listed size">4–6 mm</td><td data-title="What to try in a 5 mm passage">Separate the sizes. A flat 6 mm disc is wider than the channel. A 5 mm disc leaves no side clearance.</td></tr><tr><th scope="row">MA182 · Holographic stars</th><td data-title="Listed size">Approx. 8 mm</td><td data-title="What to try in a 5 mm passage">Try the larger open area or a separate chamber. Check how the star turns before using it in a connecting path.</td></tr></tbody></table></div>
<p>All three references list 500 g bags. These catalog sizes are starting points for sampling. They do not give the measured maximum span, thickness or a guaranteed fit. The 5 mm channel is an example. Measure the finished gap on your own card.</p>
<div class="gdm-products c3"><a href="/v2-preview/products/sequins-glitter-confetti/ma059-rainbow-star-glitter-confetti/" class="gdm-product"><span class="gdm-photo"><img src="/assets/images/products/batch-2026-10-18-supplement/ma059/ma059-rainbow-star-glitter-confetti-01.jpg" width="480" height="480" loading="lazy" alt="Iridescent four-point star confetti"></span><b>MA059 · Rainbow stars ↗</b><small>4 mm · 500 g per bag</small></a><div class="gdm-product"><span class="gdm-photo"><img src="/assets/images/products/batch-2026-10-18-supplement/ma274/ma274-mixed-round-craft-confetti-sequins-01.jpg" width="480" height="480" loading="lazy" alt="Mixed sizes of round craft confetti"></span><b>MA274 · Mixed rounds</b><small>4–6 mm · 500 g per bag</small></div><div class="gdm-product"><span class="gdm-photo"><img src="/assets/images/products/batch-2026-10-20/ma182/ma182-holographic-star-confetti-sequins-01.jpg" width="480" height="480" loading="lazy" alt="Clear holographic star confetti"></span><b>MA182 · Holographic stars</b><small>Approx. 8 mm · 500 g per bag</small></div></div>
<h2 id="s2-2">Run a two-card test before sealing a production batch</h2>
<p>Use the same die, backing, foam and clear film for both samples. Build one with a small number of the largest pieces. Fill the second with your intended retail mix. Keep one spare sample of each loose shape for measuring.</p>
<ol><li><strong>Measure across the face.</strong> Measure a round across its diameter. Rotate a star and check the widest pair of points. A true 4 mm disc in a straight 5 mm channel has 1 mm of total sideways clearance, or 0.5 mm on each side when centered.</li>
<li><strong>Check the side view.</strong> A cupped piece can sit higher than a flat one. Compare its full height with the gap in a sealed test card. Press the edges as you would during assembly and let the adhesive set as directed.</li>
<li><strong>Repeat the same movement.</strong> Tip each card slowly from left to right and back five times. Record which shapes cross the neck, where they pause and whether they release without tapping. Turn the card upright and repeat.</li></ol>
<aside class="gdm-notebox"><h3>A practical approval rule</h3><p>For a design that needs every piece to travel, agree in advance that all test pieces must cross the neck on each tilt without tapping. For a design with separate chambers, evaluate movement inside each chamber instead. These are suggested checks for your design.</p></aside>
<h2 id="s2-3">Why are the sequins sticking?</h2>
<div class="gdm-table"><table><caption>Change one variable at a time</caption><thead><tr><th scope="col">What you see</th><th scope="col">First thing to check</th><th scope="col">Next sample</th></tr></thead><tbody><tr><th scope="row">The same star catches at the same bend.</th><td data-title="First thing to check">A point may be meeting a corner or exposed glue.</td><td data-title="Next sample">Try a rounded inner corner or a smaller shape.</td></tr><tr><th scope="row">The sparse sample moves, the full one stalls.</th><td data-title="First thing to check">Pieces may overlap and crowd the neck.</td><td data-title="Next sample">Reduce the fill weight while keeping the same shape mix.</td></tr><tr><th scope="row">Pieces cling across the film.</th><td data-title="First thing to check">Check static, residue and the clearance under the film.</td><td data-title="Next sample">Compare a clean second film with the same spacer and fill.</td></tr><tr><th scope="row">Nothing moves after sealing.</th><td data-title="First thing to check">The foam may compress or adhesive may enter the chamber.</td><td data-title="Next sample">Check the final gap and rebuild a small sample with a different spacer.</td></tr></tbody></table></div>
<section class="gdm-faq"><h2>Buyer questions</h2><h3>Can I choose foam thickness from the sequin diameter?</h3><p>Diameter describes the face of a round sequin. The space it needs under the window depends on its profile and overlap. Check both dimensions on the assembled sample.</p><h3>Can I use two sizes in one card?</h3><p>Yes. If the larger shape needs to stay in one area, consider a separate pocket. Test the combined fill because small pieces can collect around a larger one.</p></section>
<section class="quote" id="q2"><span class="gdm-cap">Sample request</span><h2>Ask for a size check</h2><p class="brief">Our shaker card has a 5 mm connecting channel. Please quote samples of MA059 and MA274. Can you check the maximum span and profile height, confirm the round size range, and advise whether the smaller rounds can be supplied separately? Please include bag weight, MOQ and sample delivery to _____.</p><div class="gdm-actions"><a href="${quoteHref}" class="gdm-btn">Request filler samples ↗</a><button type="button" class="cp" hidden>Copy request</button></div><span role="status" class="status"></span></section>
<section class="gdm-more"><h2>Keep exploring</h2><a href="/v2-preview/blog/sample-approval-checklist/">Build a sample approval checklist <span>↗</span></a></section>
</div></article>`
  },
  {
    slug: "bulk-polymer-clay-sprinkles-kit-packing",
    category: "Polymer Clay & Packing",
    title: "Bulk Polymer Clay Sprinkles for 200 Craft Kits",
    seoTitle: "Bulk Polymer Clay Sprinkles for 200 Kits | HAIBUCRAFT",
    description: "Plan a two-part craft kit with dragon fruit and leaf slices. Compare 500 g bags with paired portions, calculate leftovers and budget the packing time.",
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    scopeReview: false,
    inquirySource: "polymer-clay-kit-packing",
    inquiryCategory: "polymer-clay-slices",
    sections: [],
    image: {"src": "/assets/images/products/batch-20261102-monica-36/yx053/yx053-dragon-fruit-polymer-clay-slices-for-bulk-craft-sourcing-01.jpg"},
    guideBody: (quoteHref) => `<article class="guide-math" aria-labelledby="title3">
    <nav class="gdm-frame math-crumb" aria-label="Breadcrumb"><div class="breadcrumbs"><a href="/v2-preview/">Home</a> / <a href="/v2-preview/blog/">Blog</a> / Bulk Polymer Clay Sprinkles for 200 Craft Kits</div></nav><header class="gdm-frame gdm-hero"><div><span class="gdm-cap">Packing &amp; costing</span><h1 id="title3">Bulk Polymer Clay Sprinkles for 200 Craft Kits</h1><p>Two hundred kits need exactly 1 kg of clay sprinkles. So why would you buy 1.5 kg? Each kit has a 3 g fruit pouch and a 2 g leaf pouch, and the two designs come in separate 500 g bags.</p><div class="gdm-by blog-authorship">By <b><a href="/v2-preview/about/editorial-policy/">HAIBUCRAFT Buyer Resources</a></b> &nbsp; · &nbsp; 4 min read &nbsp; · &nbsp; <time datetime="2026-12-17">December 17, 2026</time></div></div><figure><svg class="gdm-drawing" role="img" aria-label="Two fruit bags and one leaf bag. 600 g of fruit and 400 g of leaves go into the kits." xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 316"><rect x="0" y="0" width="440" height="316" rx="22" fill="#eeeafa" opacity="1"/><text x="220" y="35" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#51408b" text-anchor="middle">THREE 500 g BAGS</text><text x="24" y="92" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#222941" text-anchor="start">Fruit 1</text><rect x="100" y="68" width="310" height="36" rx="6" fill="white" opacity="1"/><rect x="100" y="68" width="310.0" height="36" rx="6" fill="#df4472" opacity="1"/><text x="255.0" y="91" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="white" text-anchor="middle">500 g</text><text x="24" y="148" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#222941" text-anchor="start">Fruit 2</text><rect x="100" y="124" width="310" height="36" rx="6" fill="white" opacity="1"/><rect x="100" y="124" width="62.0" height="36" rx="6" fill="#df4472" opacity="1"/><text x="131.0" y="147" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="white" text-anchor="middle">100 g</text><text x="286.0" y="147" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#222941" text-anchor="middle">400 g</text><text x="24" y="204" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#222941" text-anchor="start">Leaf</text><rect x="100" y="180" width="310" height="36" rx="6" fill="white" opacity="1"/><rect x="100" y="180" width="248.0" height="36" rx="6" fill="#248674" opacity="1"/><text x="224.0" y="203" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="white" text-anchor="middle">400 g</text><text x="379.0" y="203" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#222941" text-anchor="middle">100 g</text><circle cx="60" cy="250" r="6" fill="#df4472"/><circle cx="74" cy="250" r="6" fill="#248674"/><text x="91" y="255" font-family="Arial, sans-serif" font-size="15" font-weight="500" fill="#222941" text-anchor="start">Used in kits</text><rect x="246" y="243" width="16" height="15" rx="3" fill="white" opacity="1"/><text x="272" y="255" font-family="Arial, sans-serif" font-size="15" font-weight="500" fill="#222941" text-anchor="start">Left over</text><text x="220" y="291" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#222941" text-anchor="middle">1,000 g used  /  500 g left</text></svg><figcaption>Illustrative allocation for a 3 g and 2 g fill per kit.</figcaption></figure></header>
    <nav class="gdm-frame gdm-toc" aria-label="In this article"><a href="#s3-1"><span>01</span>Work out the bags</a><a href="#s3-2"><span>02</span>Compare costs</a><a href="#s3-3"><span>03</span>Check a pilot kit</a><a href="#q3">Sample request ↓</a></nav>
    <div class="gdm-copy">
<p class="gdm-lead">For this two-design kit, order two bags of dragon fruit and one of green leaves if you buy whole 500 g bags. To compare a prepacked option, ask for 200 pairs of pouches, or 400 individual pouches.</p>
<h2 id="s3-1">How much of each design do 200 kits need?</h2>
<p>Suppose your customers use the fruit slices to fill a shaker tag and the green leaves to decorate its border. They need to open the two portions separately. Keeping each design in its own bin helps you see what will run out first.</p>
<div class="gdm-products c2"><a href="/v2-preview/products/polymer-clay-slices/yx053-dragon-fruit-polymer-clay-slices-for-bulk-craft-sourcing-yx053/" class="gdm-product"><span class="gdm-photo"><img src="/assets/images/products/batch-20261102-monica-36/yx053/yx053-dragon-fruit-polymer-clay-slices-for-bulk-craft-sourcing-01.jpg" width="480" height="480" loading="lazy" alt="Round polymer clay slices with a dragon fruit pattern"></span><b>YX053 · Dragon fruit ↗</b><small>5 mm · 500 g per bag</small></a><a href="/v2-preview/products/polymer-clay-slices/yx329-green-leaf-polymer-clay-slices-for-bulk-craft-sourcing-yx329/" class="gdm-product"><span class="gdm-photo"><img src="/assets/images/products/batch-20261102-monica-36/yx329/yx329-green-leaf-polymer-clay-slices-for-bulk-craft-sourcing-01.jpg" width="480" height="480" loading="lazy" alt="Green polymer clay leaf slices"></span><b>YX329 · Green leaf ↗</b><small>5 mm · 500 g per bag</small></a></div>
<p><a href="/v2-preview/products/polymer-clay-slices/yx053-dragon-fruit-polymer-clay-slices-for-bulk-craft-sourcing-yx053/">YX053 dragon fruit</a> and <a href="/v2-preview/products/polymer-clay-slices/yx329-green-leaf-polymer-clay-slices-for-bulk-craft-sourcing-yx329/">YX329 green leaves</a> both list a 5 mm size and a 500 g reference bag. The 3 g and 2 g portions below are a kit designer’s example. These decorative clay pieces are for crafts only. Confirm portion packing and minimum quantities before budgeting.</p>
<div class="gdm-table"><table><caption>Whole bags for 200 two-part kits</caption><thead><tr><th scope="col">Design</th><th scope="col">Required net fill</th><th scope="col">Whole bags</th><th scope="col">Unused material</th></tr></thead><tbody><tr><th scope="row">YX053 fruit</th><td data-title="Required net fill">200 × 3 g = 600 g</td><td data-title="Whole bags">2 × 500 g</td><td data-title="Unused material">400 g</td></tr><tr><th scope="row">YX329 leaves</th><td data-title="Required net fill">200 × 2 g = 400 g</td><td data-title="Whole bags">1 × 500 g</td><td data-title="Unused material">100 g</td></tr><tr><th scope="row">Combined</th><td data-title="Required net fill">1,000 g</td><td data-title="Whole bags">3 bags · 1,500 g</td><td data-title="Unused material">500 g</td></tr></tbody></table></div>
<p>One bag of each would give you the right total weight. But 500 g of fruit only fills 166 complete 3 g portions, leaving 2 g of fruit and 34 kits short. Extra leaves cannot fill those fruit pouches.</p>
<aside class="gdm-notebox"><h3>How far will the leftovers go?</h3><p>After 200 kits, the remaining 400 g of fruit can fill 133 more fruit pouches. The remaining 100 g of leaves can fill only 50 leaf pouches. That gives you material for 50 more matching kits before losses.</p></aside>
<section class="calc" data-type="clay"><h3>Plan your own two-pouch run</h3><div class="fields"><label>Kits<input type="number" inputmode="numeric" value="200" min="1" max="100000" step="1"></label><label>Fruit per kit (g)<input type="number" inputmode="decimal" value="3" min="0.1" max="1000" step="0.1"></label><label>Leaves per kit (g)<input type="number" inputmode="decimal" value="2" min="0.1" max="1000" step="0.1"></label><label>Bag size (g)<input type="number" inputmode="numeric" value="500" min="1" max="100000" step="1"></label></div><output aria-live="polite">3 bags total. Fruit needs 2 bags with 400 g left. Leaves need 1 bag with 100 g left. Ask for 400 pouches if prepacked.</output><small>Use the same bag size for both designs. Quantities exclude samples and losses. Editing this example updates the request below.</small><button class="reset" type="button" hidden>Reset example</button></section>
<h2 id="s3-2">Is it cheaper to buy loose bags or prepacked portions?</h2>
<p>Ask for two prices delivered to the same postal code by the same arrival date. For the loose option, include all three bags, empty pouches, labels, the time to weigh and seal 400 portions, and freight. For the prepacked option, confirm whether each fruit pouch arrives paired with a leaf pouch or whether your team still has to sort them.</p>
<h3>Find your break-even price for prepacked kits</h3>
<p>Time a small run from opening the bulk bag through sealing and pairing the pouches. For example, if ten complete kits take 15 minutes, 200 kits take about five hours at that pace. At an illustrative labor cost of $18 per hour, that’s $90, or $0.45 per kit, before empty pouches and labels.</p>
<p>If a delivered prepacked quote costs $80 more than the delivered loose material and removes all five hours of work, the labor saving alone covers the difference. If two hours of sorting remain, you save only $54 in labor. You would need another $26 in savings on supplies or other costs to break even. Use your own costs and supplier quotes in the comparison below.</p>
<section class="calc" data-type="cost"><h3>Compare two delivered quotes</h3><div class="fields"><label>Loose goods ($)<input type="number" inputmode="decimal" value="100" min="0" max="10000000" step="0.01"></label><label>Pouches &amp; labels ($)<input type="number" inputmode="decimal" value="20" min="0" max="10000000" step="0.01"></label><label>Labor saved (hours)<input type="number" inputmode="decimal" value="5" min="0" max="10000" step="0.1"></label><label>Labor per hour ($)<input type="number" inputmode="decimal" value="18" min="0" max="10000" step="0.01"></label><label>Prepacked goods ($)<input type="number" inputmode="decimal" value="180" min="0" max="10000000" step="0.01"></label></div><output aria-live="polite">Break-even delivered price is $210.00. Prepacking saves $30.00 for this run.</output><small>Illustrative USD totals for the same run. Include freight in each goods quote. Enter only supplies and labor you would save. No resale value is assigned to leftovers.</small><button class="reset" type="button" hidden>Reset example</button></section>
<h2 id="s3-3">What should the pilot kit prove?</h2>
<p>Lay out one fruit pouch and one leaf pouch next to the instruction card. Check that each portion fits its intended space and that a packer can tell them apart at a glance. Weigh the contents without the empty bag and agree on a fill tolerance for each design.</p>
<p>For a reorder, store each leftover design under its own SKU and lot reference. Subtract usable stock by design before rounding up to full bags. If you only plan one run, include the cost of unused material in that run’s budget.</p>
<section class="gdm-faq"><h2>Buyer questions</h2><h3>Does 5 mm tell me how many slices are in a gram?</h3><p>Size alone cannot establish the count. If each kit needs a fixed number of leaves, count a weighed sample and request a separate piece-count option.</p><h3>Should I request 200 or 400 labels?</h3><p>For a label on every inner pouch you need 400. A single outer label for each paired kit takes 200. Specify where the labels go when comparing quotes.</p></section>
<section class="quote" id="q3"><span class="gdm-cap">Sample request</span><h2>Compare both packing options</h2><p class="brief">Please quote YX053 and YX329 for 200 craft kits. Option A is two 500 g bags of fruit and one 500 g bag of leaves. Option B is 200 paired sets, each with a 3 g fruit pouch and a 2 g leaf pouch. Please confirm feasibility, minimums, fill tolerance, label costs, carton weight and delivery to _____ by _____.</p><div class="gdm-actions"><a href="${quoteHref}" class="gdm-btn">Request a packing comparison ↗</a><button type="button" class="cp" hidden>Copy request</button></div><span role="status" class="status"></span></section>
<section class="gdm-more"><h2>Keep exploring</h2><a href="/v2-preview/blog/craft-supply-piece-count-net-weight/">Compare piece count and net weight <span>↗</span></a></section>
</div></article>`
  },
];

// The standard generator still owns the SEO route, author data, quote parameters and site maps.
export function renderBuyingGuide(article, quoteHref, structuredData, escapeHtml) {
  return `<!DOCTYPE html>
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
  <style>
${styles}
  </style>
  <script type="application/ld+json">${structuredData}</script>
</head>
<body data-page="blog-article">
  <div data-site-header></div>
  <main>
    ${article.guideBody(quoteHref)}
  </main>
  <div data-site-footer></div>
  <script src="/v2-preview/assets/components.js"></script>
  <script src="/v2-preview/assets/site-v2.js"></script><script src="/v2-preview/assets/inquiry-experience.js?v=20260929-simple" defer></script>
  <script>
${controls}
  </script>
</body>
</html>
`;
}
