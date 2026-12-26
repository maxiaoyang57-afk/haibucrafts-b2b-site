(() => {
const el=id=>document.getElementById(id);
const modal=el('chooser');
const db={
  "SLM10060": {
    "name": "Rose & heart mix",
    "spec": "30 g bag option",
    "url": "/v2-preview/products/slime-charms/slm10060-valentine-rose-heart-lip-slime-decoration-mix/",
    "img": "/assets/images/products/batch-2026-10-26-monica/slm10060/slm10060-valentine-rose-heart-and-lip-slime-decoration-mix-01.jpg"
  },
  "YX625": {
    "name": "Red heart clay slices",
    "spec": "5 mm · 500 g/bag",
    "url": "/v2-preview/products/polymer-clay-slices/yx625-red-heart-polymer-clay-slices-for-bulk-craft-sourcing-yx625/",
    "img": "/assets/images/products/batch-20261102-monica-36/yx625/yx625-red-heart-polymer-clay-slices-for-bulk-craft-sourcing-01.jpg"
  },
  "MA602": {
    "name": "Mini pastel hearts",
    "spec": "Confirm size & pack",
    "url": "/v2-preview/products/sequins-glitter-confetti/ma602-pastel-mini-heart-sequins/",
    "img": "/assets/images/products/pastel-mini-heart-sequins.webp"
  },
  "SLM574": {
    "name": "Easter slime mix",
    "spec": "Clay & resin mix",
    "url": "/v2-preview/products/slime-charms/slm574-wholesale-easter-slime-filler-mix-with-eggshell-sprinkles-carrot-clay-slices-resin-charms/",
    "img": "/assets/images/products/batch-2026-09-09/slm574/slm574-easter-slime-filler-mix-01.jpg"
  },
  "RW26154": {
    "name": "Easter egg flatbacks",
    "spec": "25 mm · 100 pcs/bag",
    "url": "/v2-preview/products/resin-charms/rw26154-25mm-easter-animal-egg-resin-flatbacks-rw26154/",
    "img": "/assets/images/products/batch-20261113-monica-45/rw26154/rw26154-easter-animal-egg-resin-flatbacks-01.jpg"
  },
  "YX154": {
    "name": "Carrot clay slices",
    "spec": "4 × 6 mm · 500 g/bag",
    "url": "/v2-preview/products/polymer-clay-slices/yx154-carrot-polymer-clay-slices/",
    "img": "/assets/images/products/batch-2026-10-18-supplement/yx154/yx154-carrot-polymer-clay-slices-01.jpg"
  },
  "SLM707": {
    "name": "St. Patrick’s mix",
    "spec": "Confirm size & pack",
    "url": "/v2-preview/products/slime-charms/slm707-st-patricks-sprinkle-mix/",
    "img": "/assets/images/products/sc009-st-patricks-sprinkle-mix.webp"
  },
  "RW004219": {
    "name": "Clover cabochons",
    "spec": "19 × 21 mm · 100 pcs/bag",
    "url": "/v2-preview/products/resin-charms/rw004219-ab-four-leaf-clover-resin-cabochons-for-bulk-craft-sourcing-rw004219/",
    "img": "/assets/images/products/batch-20261114-monica-47/rw004219/rw004219-ab-four-leaf-clover-resin-cabochons-01.jpg"
  },
  "YX329": {
    "name": "Leaf clay slices",
    "spec": "5 mm · 500 g/bag",
    "url": "/v2-preview/products/polymer-clay-slices/yx329-green-leaf-polymer-clay-slices-for-bulk-craft-sourcing-yx329/",
    "img": "/assets/images/products/batch-20261102-monica-36/yx329/yx329-green-leaf-polymer-clay-slices-for-bulk-craft-sourcing-01.jpg"
  },
  "YX241": {
    "name": "Daisy clay discs",
    "spec": "5 mm · 500 g/bag",
    "url": "/v2-preview/products/polymer-clay-slices/yx241-daisy-flower-polymer-clay-discs-for-bulk-sourcing-yx241/",
    "img": "/assets/images/products/batch-20261102-monica-37/yx241/yx241-daisy-flower-polymer-clay-discs-01.jpg"
  },
  "RW26761": {
    "name": "Five-petal flowers",
    "spec": "11 or 19 mm",
    "url": "/v2-preview/products/resin-charms/rw26761-pastel-five-petal-resin-flower-decorations-for-bulk-craft-sourcing/",
    "img": "/assets/images/products/batch-20261102-monica-36/rw26761/rw26761-pastel-five-petal-resin-flower-decorations-01.jpg"
  },
  "SLM10008": {
    "name": "Pastel flower mix",
    "spec": "Confirm mix & pack",
    "url": "/v2-preview/products/slime-charms/slm10008-pastel-flower-slime-charm-mix/",
    "img": "/assets/images/products/batch-2026-08/slm10008/slm10008-pastel-flower-slime-charms-01.webp"
  },
  "MA225": {
    "name": "Patriotic stars",
    "spec": "Confirm size & pack",
    "url": "/v2-preview/products/sequins-glitter-confetti/ma225-patriotic-star-confetti-mix/",
    "img": "/assets/images/products/patriotic-star-confetti-mix.webp"
  },
  "YM109": {
    "name": "Patriotic tube glitter",
    "spec": "Confirm size & pack",
    "url": "/v2-preview/products/sequins-glitter-confetti/ym109-patriotic-tube-glitter-mix/",
    "img": "/assets/images/products/patriotic-tube-glitter-mix.webp"
  },
  "SLM10058": {
    "name": "Ocean slime mix",
    "spec": "500 g bag option",
    "url": "/v2-preview/products/slime-charms/slm10058-sea-theme-slime-decoration-mix/",
    "img": "/assets/images/products/batch-2026-10-26-monica/slm10058/slm10058-sea-theme-slime-decoration-mix-01.jpg"
  },
  "MA109": {
    "name": "Seashell sequins",
    "spec": "Confirm size & pack",
    "url": "/v2-preview/products/sequins-glitter-confetti/ma109-pastel-seashell-paillette-mix/",
    "img": "/assets/images/products/pastel-seashell-paillette-mix.webp"
  },
  "RW24850": {
    "name": "Pastel stingrays",
    "spec": "≈ 25 × 27 mm · 100 pcs/bag",
    "url": "/v2-preview/products/resin-charms/rw24850-pastel-stingray-resin-miniatures/",
    "img": "/assets/images/products/batch-20261028-monica-16/rw24850/rw24850-pastel-stingray-resin-miniatures-01.jpg"
  },
  "SLM10002": {
    "name": "Pink ghost mix",
    "spec": "Confirm mix & pack",
    "url": "/v2-preview/products/slime-charms/slm10002-pink-halloween-ghost-fruit-slime-charm-mix/",
    "img": "/assets/images/products/batch-2026-08/slm10002/slm10002-pink-halloween-ghost-fruit-slime-charms-01.webp"
  },
  "SLM10004": {
    "name": "Candy corn mix",
    "spec": "Confirm mix & pack",
    "url": "/v2-preview/products/slime-charms/slm10004-halloween-skeleton-candy-corn-slime-charm-mix/",
    "img": "/assets/images/products/batch-2026-08/slm10004/slm10004-halloween-skeleton-candy-corn-slime-charms-01.webp"
  },
  "YX958": {
    "name": "Peppermint slices",
    "spec": "5 mm · 500 g/bag",
    "url": "/v2-preview/products/polymer-clay-slices/yx958-halloween-peppermint-polymer-clay-slices/",
    "img": "/assets/images/products/batch-2026-10-21/yx958/yx958-halloween-peppermint-polymer-clay-slices-01.jpg"
  },
  "RW26137": {
    "name": "Turkey charms",
    "spec": "≈ 25 mm · 100 pcs/bag",
    "url": "/v2-preview/products/resin-charms/rw26137-thanksgiving-turkey-resin-charm-assortment-rw26137/",
    "img": "/assets/images/products/batch-20261115-monica-49/rw26137/rw26137-thanksgiving-turkey-resin-charm-assortment-01.jpg"
  },
  "YX3491": {
    "name": "Maple leaf clay",
    "spec": "500 g/bag",
    "url": "/v2-preview/products/polymer-clay-slices/yx3491-autumn-maple-leaf-polymer-clay-sprinkles/",
    "img": "/assets/images/products/batch-2026-10-19/yx3491/yx3491-autumn-maple-leaf-polymer-clay-sprinkles-01.jpg"
  },
  "MA119": {
    "name": "Maple leaf sequins",
    "spec": "Confirm size & pack",
    "url": "/v2-preview/products/sequins-glitter-confetti/ma119-autumn-maple-leaf-holographic-sequins/",
    "img": "/assets/images/products/autumn-maple-leaf-sequins.webp"
  },
  "SLM26529": {
    "name": "Gingerbread mix",
    "spec": "Clay & resin mix",
    "url": "/v2-preview/products/slime-charms/slm26529-wholesale-christmas-slime-filler-mix-with-polymer-clay-sprinkles-resin-gingerbread-charms/",
    "img": "/assets/images/products/batch-2026-09-09/slm26529/slm26529-christmas-gingerbread-slime-filler-mix-01.jpg"
  },
  "MA175": {
    "name": "Candy cane confetti",
    "spec": "500 g mix",
    "url": "/v2-preview/products/sequins-glitter-confetti/ma175-wholesale-500-g-christmas-candy-cane-sequin-confetti-mix-in-red-green-silver-gold/",
    "img": "/assets/images/products/batch-2026-09-09/ma175/ma175-christmas-candy-cane-sequin-confetti-01.jpg"
  },
  "RW26796": {
    "name": "Resin holiday mix",
    "spec": "Confirm mix & pack",
    "url": "/v2-preview/products/resin-charms/rw26796-wholesale-mixed-christmas-resin-charms-for-slime-crafts-seasonal-accessories/",
    "img": "/assets/images/products/batch-2026-09-20/rw26796/rw26796-mixed-christmas-resin-charms-01.jpg"
  }
};
const themes={
v:['Valentine’s Day','SLM10060 YX625 MA602','Combine hearts and flowers for Valentine craft kits.'],
e:['Easter','SLM574 RW26154 YX154','Compare egg flatbacks, carrot clay slices and a mixed filler for spring kits.'],
p:['St. Patrick’s Day','SLM707 RW004219 YX329','Pair green sprinkles with four-leaf clovers for March collections.'],
m:['Mother’s Day','YX241 RW26761 SLM10008','Pick floral pieces for gift sets. UK and US Mother’s Day fall on different dates.'],
j:['Fourth of July','MA225 YM109','Compare star shapes and tube glitter for patriotic shaker kits.'],
s:['Summer','SLM10058 MA109 RW24850','Choose ocean-themed decorations for summer kits.'],
h:['Halloween','SLM10002 SLM10004 YX958','Choose a mixed filler or a single motif for Halloween kits.'],
t:['Thanksgiving','RW26137 YX3491 MA119','Compare autumn leaf finishes and turkey motifs for fall projects.'],
c:['Christmas','SLM26529 MA175 RW26796','Plan a festive assortment and request delivery by your packing date.']};
// US and UK buying windows, indexed by calendar month.
const seasons=['vepm','vepm','epmj','mjs','jsh','shc','hcs','hct','hct','ctv','ctv','vec','vepm'],uk=['vem','mve','ems','ems','shc','shc','hcs','hcs','hcs','chv','cve','vem','vem'];
let active,keys,reviewing=false;
const media=matchMedia('(max-width:680px)');
// Only the small chooser icons use thumbnails. Keep full images in the product dialog.
const thumbRoot=new URL('holiday-thumbs/',document.currentScript.src);
const thumb=sku=>new URL(sku+'.webp',thumbRoot).href;
const island=el('island'),trigger=el('season'),tray=el('tray');
let pin=false,hideTimer,hoverTimer;
function drawTiles(full=false){
 island.classList.toggle('full',full);
 el('allSeason').lastElementChild.textContent=full?'Seasonal picks':'All 9 themes';
 el('tiles').innerHTML=(full?Object.keys(themes):keys.slice(0,3)).map(key=>{
  const [name,skus]=themes[key];
  return '<button type="button" aria-haspopup="dialog" data-holiday="'+key+'"><span><img src="'+thumb(skus.split(' ')[0])+'" alt=""></span><b>'+name+'</b></button>';
 }).join('');
 el('tiles').scrollTop=0;
}
function setTray(open,locked=false){
 clearTimeout(hideTimer);clearTimeout(hoverTimer);
 pin=open&&locked;
 if(open&&!island.classList.contains('is-open'))drawTiles();
 island.classList.toggle('is-open',open);
 trigger.setAttribute('aria-expanded',String(open));tray.inert=!open;
}
function foldTray(){trigger.focus({preventScroll:true});setTray(false)}
function move(){
 const heading=el('home-heading');
 heading.textContent=originalTitle;
 if(!media.matches){
  const accent=document.createElement('em');
  accent.textContent='& craft mix-ins';
  heading.replaceChildren('Wholesale charms',document.createElement('br'),accent);
 }

 if(modal.open)modal.close();setTray(false);
 if(media.matches){
 document.querySelector('.hero-copy form').after(el('dock'));document.body.append(modal);
 trigger.setAttribute('aria-controls','chooser');trigger.setAttribute('aria-haspopup','dialog');trigger.removeAttribute('aria-expanded')
 }else{
 document.querySelector('.product-first-hero').prepend(el('dock'));el('dock').append(modal);
 trigger.setAttribute('aria-controls','tray');trigger.removeAttribute('aria-haspopup');
 }
}
island.addEventListener('pointerenter',e=>{
 if(media.matches||e.pointerType!=='mouse'||modal.open)return;
 clearTimeout(hideTimer);if(!island.classList.contains('is-open'))hoverTimer=setTimeout(()=>setTray(true),75);
});
island.addEventListener('pointerleave',()=>{
 clearTimeout(hoverTimer);if(!pin&&!media.matches&&!tray.contains(document.activeElement))hideTimer=setTimeout(()=>setTray(false),220);
});
trigger.addEventListener('click',()=>{if(media.matches){openList(false);return}setTray(!pin,!pin)});
trigger.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&!media.matches){e.preventDefault();setTray(true,true);el('tiles').firstElementChild.focus()}});
el('tiles').addEventListener('click',e=>{
 const btn=e.target.closest('button[data-holiday]');if(!btn)return;
 active=btn.dataset.holiday;foldTray();openList(false)
});
el('allSeason').onclick=()=>{pin=true;drawTiles(!island.classList.contains('full'));if(el('allSeason').matches(':focus-visible'))el('tiles').firstElementChild.focus()};
el('fold').onclick=foldTray;
el('isQuote').onclick=()=>{foldTray();openList(true)};
document.addEventListener('pointerdown',e=>{if(!media.matches&&!island.contains(e.target)&&!e.target.closest('.hero-product-display,.hero-copy'))setTray(false)});
document.addEventListener('keydown',e=>{if(!modal.open&&e.key==='Escape'&&island.classList.contains('is-open'))foldTray()});
island.addEventListener('focusout',e=>{if(!media.matches&&e.relatedTarget&&!island.contains(e.relatedTarget))setTray(false)});
const originalTitle=el("home-heading").textContent;
move();media.addEventListener('change',move);
function season(){if(!media.matches){if(modal.open)modal.close();setTray(false)}keys=(/^en-GB$/i.test(navigator.language)?uk:seasons)[new Date().getMonth()+1].split('');active=keys[0];el('lead').textContent=keys.slice(0,2).map(k=>themes[k][0]).join(' & ');el('mini').innerHTML=keys.slice(0,3).map(k=>'<img src="'+thumb(themes[k][1].split(' ')[0])+'" alt="">').join('');}
season();
el("dock").hidden=false;

// Quantities live only in the native quote list. Store delivery details per tab.
const draftKey = 'haibu_seasonal_v1';
const themeFor = new Map();
for (const [key, group] of Object.entries(themes)) {
  for (const sku of group[1].split(' ')) themeFor.set(sku, key);
}
let list, items = [], dates = {};
const selected = () => items.filter(item => themeFor.has(item.sku));
const notice = message => { el('notice').textContent = message; };
function saveDraft() {
  const lines = selected().map(({sku}) => {
    const key = themeFor.get(sku);
    return {sku, theme: themes[key][0], date: dates[key] || ''};
  });
  try {
    if (!lines.length) sessionStorage.removeItem(draftKey);
    else sessionStorage.setItem(draftKey, JSON.stringify({
      country: el('country').value, arrival: el('arrival').value,
      notes: el('notes').value, lines
    }));
    return true;
  } catch {
    notice('Browser storage is unavailable. Use the header quote list and enter shipping details there.');
    return false;
  }
}
function restore() {
  dates = {};
  for (const key of ['country','arrival','notes']) el(key).value = '';
  try {
    const draft = JSON.parse(sessionStorage.getItem(draftKey));
    if (!draft?.lines?.some(line => selected().some(item => item.sku === line.sku))) return;
    for (const key of ['country','arrival','notes']) el(key).value = draft[key] || '';
    for (const line of draft.lines) {
      if (line.date && themeFor.has(line.sku)) dates[themeFor.get(line.sku)] = line.date;
    }
  } catch { /* The quote list can still be viewed. */ }
}
let loadFailed = false;
function updateControls() {
  const count = selected().length;
  el('isQuote').hidden = !count;
  el('isQuote').textContent = 'Seasonal list (' + count + ')';
  el('next').disabled = !count;
  el('next').textContent = reviewing ? 'Continue to quote' : 'Review list (' + count + ')';
  el('hint').textContent = list ? items.length + ' of 20 products in your full quote list.' : loadFailed ? 'Quote list unavailable.' : 'Loading quote list…';
  for (const button of el('cards').querySelectorAll('button')) {
    const sku = button.dataset.sku;
    const added = items.some(item => item.sku === sku);
    button.disabled = !list;
    button.classList.toggle('added', added);
    button.textContent = added ? '✓ Added' : '＋ Add';
    button.setAttribute('aria-pressed', String(added));
    button.setAttribute('aria-label', (added ? 'Remove ' : 'Add ') + sku);
  }
}
function refresh() {
  if (!list) return;
  try {
    items = list.getItems();
    restore();
    if (modal.open && reviewing) review();
    updateControls();
    if (el('notice').textContent.includes('list is full')) notice('');
  } catch (error) { notice(error.message); }
}
function change(sku, quantity) {
  notice('');
  try {
    list.setItem(sku, quantity);
    items = list.getItems();
    updateControls();
    if (quantity === null && !selected().some(item => themeFor.get(item.sku) === themeFor.get(sku))) {
      delete dates[themeFor.get(sku)];
    }
    if (!selected().length) restore();
    saveDraft();
    return true;
  } catch (error) {
    notice(error.message);
    return false;
  }
}
function choose(key) {
  active = key;
  const order = [...new Set([...keys.slice(0,3),key])];
  el('pick').innerHTML = order.map(k =>
    '<button data-k="'+k+'" aria-pressed="'+(k===key)+'">'+themes[k][0]+'</button>'
  ).join('') + '<select aria-label="All themes" id="more"><option value="">All themes</option>' +
    Object.keys(themes).map(k => '<option value="'+k+'">'+themes[k][0]+'</option>').join('') + '</select>';
  el('purpose').textContent = themes[key][2];
  el('cards').innerHTML = themes[key][1].split(' ').map(sku => {
    const p = db[sku];
    return '<div class="tile"><a href="'+p.url+'" target="_blank" rel="noopener"><img src="'+p.img+
      '" alt=""><small>'+sku+'</small>'+p.name+' ↗</a><span>'+p.spec+
      '</span><button data-sku="'+sku+'"></button></div>';
  }).join('');
  updateControls();
  el('scroll').scrollTop = 0;
}
el('pick').onclick = e => { if (e.target.dataset.k) choose(e.target.dataset.k); };
el('pick').onchange = e => { if (e.target.value) choose(e.target.value); };
el('cards').onclick = e => {
  const sku = e.target.dataset.sku;
  if (sku) change(sku, items.some(item => item.sku === sku) ? null : '');
};
function review() {
  const lines = selected();
  const other = items.length - lines.length;
  el('lines').textContent = lines.length ? '' : 'No seasonal products selected.';
  if (other) el('lines').textContent += ' Your full quote also includes ' + other + ' other product(s). Review them on the next page.';
  el('fields').hidden = !lines.length;
  const groups = new Set();
  for (const {sku,quantity} of lines) {
    const key = themeFor.get(sku);
    groups.add(key);
    const row = document.createElement('div');
    row.className = 'line';
    row.innerHTML = '<img src="'+db[sku].img+'" alt=""><div><b>'+db[sku].name+'</b><small>'+sku+
      ' · '+themes[key][0]+'</small></div><input maxlength="80" aria-label="Quantity for '+sku+
      '" placeholder="Qty + unit"><button aria-label="Remove '+sku+'">×</button>';
    const input = row.querySelector('input');
    input.value = quantity;
    input.oninput = () => { if (!change(sku, input.value)) input.value = items.find(item => item.sku === sku)?.quantity || ''; };
    row.querySelector('button').onclick = () => { if (change(sku, null)) review(); };
    el('lines').append(row);
  }
  const wrap = el('splitDates');
  wrap.hidden = groups.size < 2 && ![...groups].some(key => dates[key]);
  wrap.innerHTML = '<p>Different delivery dates? Enter only exceptions to the target above.</p><div class="two"></div>';
  for (const key of groups) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    label.textContent = themes[key][0] + ' arrival';
    input.type = 'date';
    input.id = 'override-' + key;
    input.value = dates[key] || '';
    input.oninput = () => { dates[key] = input.value; saveDraft(); };
    label.append(input);
    wrap.lastElementChild.append(label);
  }
}
function openList(showReview) {
  if (!media.matches) setTray(false);
  reviewing = showReview;
  el('browse').hidden = el('hint').hidden = reviewing;
  el('draft').hidden = el('back').hidden = !reviewing;
  el('dlgtitle').textContent = reviewing ? 'Your seasonal list' : 'Shop by holiday';
  if (reviewing) review();
  else choose(active);
  el('scroll').scrollTop = 0;
  updateControls();
  if (!modal.open) media.matches ? modal.showModal() : modal.show();
  if (!media.matches) el('dock').scrollIntoView({block:'start',behavior:'instant'});
  el('dismiss').focus({preventScroll:true});
}
function exitList() {
  modal.close();
  trigger.focus({preventScroll:true});
  if (!media.matches) window.scrollTo({top:0,behavior:'instant'});
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.open && !media.matches) { e.preventDefault(); exitList(); }
});
el('back').onclick = () => openList(false);
el('dismiss').onclick = exitList;
modal.onclick = e => {
  if (e.target !== modal) return;
  const b = modal.getBoundingClientRect();
  if (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom) exitList();
};
for (const id of ['country','arrival','notes']) el(id).oninput = saveDraft;
el('next').onclick = () => {
  if (!reviewing) return openList(true);
  if (saveDraft()) location.assign('/v2-preview/quote/?quote_list=1&source=seasonal');
};
window.addEventListener('pageshow', refresh);
window.addEventListener('storage', e => { if (e.key === 'haibu_quote_list_v1' || !e.key) refresh(); });
(async () => {
  try {
    const api = await window.HAIBU_QUOTE_LIST_READY;
    if (!api?.setItem || !await api.ready) throw new Error();
    items = api.getItems();
    list = api;
    refresh();
  } catch {
    loadFailed = true;
    updateControls();
    notice('Reload to try again or open a product to request an individual quote.');
  }
})();

})();
