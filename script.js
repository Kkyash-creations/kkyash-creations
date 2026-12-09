'use strict';
// Edit these settings to update every generated contact link.
// REPLACE_WITH_WHATSAPP_NUMBER: international digits, including country code.
// Assumption: the supplied 7095697211 is an Indian number (+91).
const REPLACE_WITH_WHATSAPP_NUMBER = '917095697211';
const REPLACE_WITH_INSTAGRAM_HANDLE = 'kkyashcreations';
const products = [
  ['58mm Circle Magnets','magnets','Classic larger circular fridge magnets with bold visual impact for photos and art.','Custom photos & artwork · Gifting ideas','round','☀','hello, sunshine','#f3e9cf','#efd383','#815328'],
  ['58mm Circle Badges','badges','Standard event & party pin badges with high-visibility front faces.','Personalised for your party or event','round','♡','good together','#efdfd8','#d8937f','#653b34'],
  ['58mm Circle Keychains','badges','Double-sided or front-graphic circular keychains for everyday carry and return gifts.','Your photo, name or graphic · Return gifts','keychain','k.','one of a kind','#dfe8e4','#1a434e','#f0d2a2'],
  ['Square Magnets 2 x 2 inches','magnets','Crisp 2 x 2 inches square magnets for photo grids, modern decor, and English, Telugu and Hindi alphabet learning sets.','Custom photo grids & little learning sets','square','A ఆ','a world of wonder','#e9e5d9','#d5dcc1','#425d4d'],
  ['Acrylic Magnets 2.5 x 3.5 inches','acrylic','Glossy, crystal-clear acrylic magnets in a pocket/trading-card proportion for vibrant gifts.','Personalised photos & artwork · A little keepsake','acrylic','✿','bloom with joy','#e1e8e2','#adc5b7','#35594e'],
  ['Acrylic Magnets 4 x 6 inches','acrylic','Statement large-format glossy acrylic magnets for portrait photos, milestones, and bold display.','Your favourite portraits & milestones','acrylic','♡','our little story','#eee2df','#d6b4ac','#754d47'],
  ['Customised Book Stickers','stickers','Personalise your books with stickers featuring your name, text or custom artwork.','Share your design, size and quantity in chat','sticker','A','this book is mine','#e9e5d9','#d5dcc1','#425d4d'],
  ['Customised Laptop Stickers','stickers','Make your laptop your own with stickers featuring your text or custom artwork.','Custom designs · Inquire for pricing','sticker','✦','make it yours','#dfe8e4','#1a434e','#f0d2a2'],
  ['Customised Car & Bike Stickers','stickers','Personalise your car or bike with stickers featuring your text or custom artwork.','Discuss size, placement and material in chat','sticker','✳','your ride, your style','#efdfd8','#d8937f','#653b34']
];
// Confirmed per-unit prices in INR. Products without a supplied price stay unpriced.
const unitPrices = {
  '58mm Circle Magnets': 59,
  '58mm Circle Badges': 59,
  '58mm Circle Keychains': 59,
  'Square Magnets 2 x 2 inches': 69,
  'Acrylic Magnets 2.5 x 3.5 inches': 129,
  'Acrylic Magnets 4 x 6 inches': 229
};
const productImages = {
  '58mm Circle Magnets': 'assets/products/58mm-circle-magnet.png',
  '58mm Circle Badges': 'assets/products/58mm-circle-badge.png',
  '58mm Circle Keychains': 'assets/products/58mm-circle-keychain.png',
  'Square Magnets 2 x 2 inches': 'assets/products/square-magnet-2x2.png',
  'Acrylic Magnets 2.5 x 3.5 inches': 'assets/products/acrylic-magnet-2-5x3-5.png',
  'Acrylic Magnets 4 x 6 inches': 'assets/products/acrylic-magnet-4x6.png',
  'Customised Book Stickers': 'assets/products/book-stickers.png',
  'Customised Laptop Stickers': 'assets/products/laptop-stickers.png',
  'Customised Car & Bike Stickers': 'assets/products/car-bike-stickers.png'
};
const formatPrice = price => `₹${price.toFixed(2)}`;
const priceMessage = name => unitPrices[name] === undefined ? '' : `\nPer unit price: ${formatPrice(unitPrices[name])}\n`;
const instagramUrl = `https://www.instagram.com/${REPLACE_WITH_INSTAGRAM_HANDLE}/`;
const whatsappUrl = message => `https://wa.me/${REPLACE_WITH_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
document.querySelectorAll('[data-instagram]').forEach(link => { link.href = instagramUrl; });
document.querySelectorAll('[data-whatsapp]').forEach(link => { link.href = whatsappUrl('Hello KKYASH creations! I would like to know more about custom keepsakes and custom orders.'); });
document.querySelector('#event-link').href = whatsappUrl('Hello KKYASH creations! I would like to inquire about custom gift bundles or a live event stall.');
document.querySelector('#year').textContent = new Date().getFullYear();
const grid = document.querySelector('#product-grid');
const select = document.querySelector('#product');
const dialog = document.querySelector('#instagram-dialog');
function showInstagram(message) {
  document.querySelector('#instagram-message').value = message;
  document.querySelector('#copy-status').textContent = '';
  dialog.showModal();
}
products.forEach(([name,category,description,note,shape,motif,words,tile,piece,ink],index) => {
  const price = unitPrices[name];
  const option = document.createElement('option'); option.value = String(index); option.textContent = name + (price === undefined ? '' : ` — ${formatPrice(price)} per unit`); select.append(option);
  const card = document.createElement('article'); card.className = 'card'; card.dataset.category = category === 'stickers' ? 'stickers' : 'keepsakes'; card.dataset.search = `${name} ${description} ${card.dataset.category === 'keepsakes' ? 'personalised keepsakes' : 'stickers'}`.toLowerCase();
  const art = document.createElement('div'); art.className = 'product-art'; art.style.setProperty('--tile',tile); art.style.setProperty('--piece',piece); art.style.setProperty('--ink',ink);
  if (productImages[name]) {
    art.className += ' product-photo';
    const image = document.createElement('img'); image.src = productImages[name]; image.alt = category === 'stickers' ? `Illustrative mockup of ${name.toLowerCase()}` : `${name} with KKYASH creations branding`; image.width = 1254; image.height = image.width; image.loading = 'lazy'; image.decoding = 'async';
    art.append(image);
    if (category === 'stickers') {
      const caption = document.createElement('span'); caption.className = 'tag'; caption.textContent = 'Illustrative mockup'; art.append(caption);
    }
  } else {
    art.setAttribute('aria-hidden','true');
    art.innerHTML = `<span class="tag">Illustrative design</span><div class="piece ${shape}"><span class="motif">${motif}</span>${words}<small>KKYASH CREATIONS</small></div>`;
  }
  const body = document.createElement('div'); body.className = 'card-body';
  const title = document.createElement('h3'); title.textContent = name;
  const text = document.createElement('p'); text.textContent = description;
  const custom = document.createElement('span'); custom.className = 'note'; custom.textContent = note;
  const actions = document.createElement('div'); actions.className = 'card-actions';
  const message = `Hello KKYASH creations! I would like to order ${name}.${priceMessage(name)} Please share customisation options, ${price === undefined ? 'pricing' : 'final pricing'} and delivery details.`;
  const whatsapp = document.createElement('a'); whatsapp.className = 'button'; whatsapp.textContent = 'Order via WhatsApp'; whatsapp.href = whatsappUrl(message); whatsapp.target = '_blank'; whatsapp.rel = 'noopener noreferrer'; whatsapp.setAttribute('aria-label',`Order ${name} via WhatsApp`);
  const instagram = document.createElement('button'); instagram.type = 'button'; instagram.className = 'button outline'; instagram.textContent = 'Order via Instagram'; instagram.setAttribute('aria-label',`Order ${name} via Instagram`); instagram.addEventListener('click',() => showInstagram(message));
  actions.append(whatsapp,instagram); body.append(title,text,custom,actions);
  if (price !== undefined) {
    const pricing = document.createElement('div'); pricing.className = 'product-price'; pricing.textContent = `${formatPrice(price)} / unit`;
    body.append(pricing);
  }
  card.append(art,body); grid.append(card);
});
let currentFilter = 'all';
function filterProducts() {
  const query = document.querySelector('#search').value.trim().toLowerCase(); let count = 0;
  grid.querySelectorAll('.card').forEach(card => { card.hidden = !((currentFilter === 'all' || card.dataset.category === currentFilter) && card.dataset.search.includes(query)); if(!card.hidden) count++; });
  document.querySelector('#results').textContent = `${count} ${count === 1 ? 'product' : 'products'} to make your own`;
  document.querySelector('#empty').hidden = count !== 0;
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click',() => {
  currentFilter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(tab => { const active = tab === button; tab.classList.toggle('active',active); tab.setAttribute('aria-pressed',String(active)); }); filterProducts();
}));
document.querySelector('#search').addEventListener('input',filterProducts);
const orderForm = document.querySelector('#order-form');
function buildMessage() {
  const name = products[Number(select.value)][0];
  return `Hello KKYASH creations! I'd like to inquire about an order.\n\nProduct: ${name}${priceMessage(name)}\nQuantity: ${document.querySelector('#quantity').value}\nCustom notes: ${document.querySelector('#notes').value.trim() || 'To discuss in chat'}\n\nPlease share final pricing, design preview and delivery details.`;
}
orderForm.addEventListener('submit',event => { event.preventDefault(); if(orderForm.reportValidity()) window.open(whatsappUrl(buildMessage()),'_blank','noopener,noreferrer'); });
document.querySelector('#instagram-order').addEventListener('click',() => { if(orderForm.reportValidity()) showInstagram(buildMessage()); });
document.querySelector('#copy-message').addEventListener('click',async () => {
  const field = document.querySelector('#instagram-message'); const status = document.querySelector('#copy-status');
  try { if(!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable'); await navigator.clipboard.writeText(field.value); status.textContent = 'Copied! Open Instagram and paste this into your DM.'; }
  catch { field.focus(); field.select(); status.textContent = 'Copy the selected message (Ctrl+C or long-press), then paste it into Instagram.'; }
});
const menu = document.querySelector('#menu'); const navigation = document.querySelector('#navigation');
function closeMenu() { menu.setAttribute('aria-expanded','false'); navigation.classList.remove('open'); }
menu.addEventListener('click',() => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded',String(open)); navigation.classList.toggle('open',open); });
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event => { if(event.key === 'Escape') closeMenu(); });
