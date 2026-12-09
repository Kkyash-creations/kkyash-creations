// Dependency-free interaction smoke test. Run: node verify.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
class Element {
  constructor() { this.children=[]; this.dataset={}; this.listeners={}; this.attributes={}; this.value=''; this.hidden=false; this.style={setProperty(){}}; this.classList={toggle(){},remove(){}}; }
  append(...nodes) { this.children.push(...nodes); }
  setAttribute(k,v) { this.attributes[k]=v; }
  getAttribute(k) { return this.attributes[k]; }
  addEventListener(k,v) { this.listeners[k]=v; }
  querySelectorAll() { return this.children; }
  reportValidity() { return Number(elements['#quantity'].value)>=1; }
  showModal() { this.open=true; }
  focus() {} select() {}
}
const html=fs.readFileSync('index.html','utf8');
const elements=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m=>['#'+m[1],new Element()]));
elements['#quantity'].value='1'; elements['#product'].value='0';
const filters=['all','keepsakes','stickers'].map(category=>{const e=new Element();e.dataset.filter=category;return e;});
const groups={'[data-filter]':filters,'[data-instagram]':[new Element()],'[data-whatsapp]':[new Element()]};
const opened=[];
const context=vm.createContext({document:{querySelector:s=>{assert.ok(elements[s],s);return elements[s];},querySelectorAll:s=>groups[s]||[],createElement:()=>new Element(),addEventListener(){}},window:{open:(...args)=>opened.push(args),isSecureContext:false},navigator:{},Date,encodeURIComponent});
vm.runInContext(fs.readFileSync('script.js','utf8'),context);
const cards=elements['#product-grid'].children;
assert.equal(cards.length,9); assert.equal(elements['#product'].children.length,9);
for(const [index,expected] of [[1,6],[2,3],[0,9]]){filters[index].listeners.click();assert.equal(cards.filter(c=>!c.hidden).length,expected);}
elements['#search'].value='Telugu';elements['#search'].listeners.input();assert.equal(cards.filter(c=>!c.hidden).length,1);
elements['#search'].value='no-such-product';elements['#search'].listeners.input();assert.equal(elements['#empty'].hidden,false);
const expectedPrices=[59,59,59,69,129,229];
const expectedImages=['58mm-circle-magnet.png','58mm-circle-badge.png','58mm-circle-keychain.png','square-magnet-2x2.png','acrylic-magnet-2-5x3-5.png','acrylic-magnet-4x6.png','book-stickers.png','laptop-stickers.png','car-bike-stickers.png'];
cards.forEach((card,index)=>{
  const body=card.children[1]; const name=body.children[0].textContent;
  const image=card.children[0].children[0];
  if(expectedImages[index]) {
    assert.equal(image.src,`assets/products/${expectedImages[index]}`);
    assert.ok(fs.existsSync(image.src));assert.ok(image.alt.toLowerCase().includes(name.toLowerCase()));assert.equal(image.loading,'lazy');
    const png=fs.readFileSync(image.src);assert.equal(png.subarray(1,4).toString(),'PNG');assert.equal(png.readUInt32BE(16),image.width);assert.equal(png.readUInt32BE(20),image.height);
  } else {assert.equal(image,undefined);}
  const actions=body.children[3].children;const url=new URL(actions[0].href);
  assert.equal(url.pathname,'/917095697211');assert.ok(url.searchParams.get('text').includes(name));
  actions[1].listeners.click();assert.ok(elements['#instagram-message'].value.includes(name));
  const price=expectedPrices[index];
  if(price === undefined){assert.equal(body.children.length,4);assert.ok(!url.searchParams.get('text').includes('Per unit price:'));}
  else {
    const formatted=`₹${price.toFixed(2)}`;
    assert.equal(body.children[4].textContent,`${formatted} / unit`);
    assert.ok(elements['#product'].children[index].textContent.includes(`${formatted} per unit`));
    assert.ok(url.searchParams.get('text').includes(`Per unit price: ${formatted}`));
    assert.ok(elements['#instagram-message'].value.includes(`Per unit price: ${formatted}`));
  }
});
elements['#product'].value='5';elements['#quantity'].value='12';elements['#notes'].value='Photos & gifts 🎁';elements['#order-form'].listeners.submit({preventDefault(){}});
const message=new URL(opened[0][0]).searchParams.get('text');assert.ok(message.includes('Quantity: 12'));assert.ok(message.includes('Photos & gifts 🎁'));assert.ok(message.includes('Acrylic Magnets 4 x 6 inches'));assert.ok(message.includes('Per unit price: ₹229.00'));
for (const [index,name] of [[6,'Customised Book Stickers'],[7,'Customised Laptop Stickers'],[8,'Customised Car & Bike Stickers']]) {
  elements['#product'].value=String(index);
  elements['#instagram-order'].listeners.click();
  assert.ok(elements['#instagram-message'].value.includes(name));
  assert.ok(!elements['#instagram-message'].value.includes('Per unit price:'));
  assert.equal(cards[index].dataset.category,'stickers');
}
elements['#quantity'].value='0';elements['#order-form'].listeners.submit({preventDefault(){}});assert.equal(opened.length,1);
elements['#menu'].listeners.click();assert.equal(elements['#menu'].attributes['aria-expanded'],'true');
for(const match of html.matchAll(/href="#([^"]+)"/g))assert.ok(elements['#'+match[1]],`Missing anchor ${match[1]}`);
for(const file of ['styles.css','script.js'])assert.ok(fs.existsSync(file));
console.log('Passed: 9 products, category counts, search/empty state, 9 WhatsApp messages, 9 Instagram messages, inquiry encoding, quantity guard, mobile menu and section anchors.');
