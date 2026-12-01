// Keep the initial HTML catalog identical to the interactive catalog.
// Run after editing products or card markup: node scripts/build-seo.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const dist = path.join(__dirname, '../dist');
const source = fs.readFileSync(path.join(dist, 'app.js'), 'utf8');
const cards = [];
const grid = {append(card) { cards.push(card); }};
const document = {
  querySelector(selector) { assert.equal(selector, '#grid'); return grid; },
  createElement(tag) { assert.equal(tag, 'article'); return {dataset: {}}; }
};
const end = source.indexOf("document.querySelectorAll('[data-category]')");
assert(end > 0, 'Cannot locate end of card renderer');
const context = {document};
vm.runInNewContext(source.slice(0, end) + ';this.catalog=products;this.quotes=episodeQuotes;', context);
const products = context.catalog;
const quotes = context.quotes;
assert.equal(cards.length, products.length, 'Expected every catalog card');
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const markup = cards.map(card => `<article class="card" id="product-${escape(card.dataset.id)}" data-id="${escape(card.dataset.id)}">${card.innerHTML}</article>`).join('\n');
const file = path.join(dist, 'index.html');
const html = fs.readFileSync(file, 'utf8');
const pattern = /(<div class="grid" id="grid">)[\s\S]*?(<\/div><div id="empty")/;
assert(pattern.test(html), 'Cannot locate catalog container');
fs.writeFileSync(file, html.replace(pattern, (_, start, end) => start + markup + end));
console.log(`Pre-rendered ${cards.length} product cards into index.html.`);

const base = 'https://thebestofsharktank.com';
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const iconTags = `<!-- Site icons -->
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-20261130.png">
<link rel="icon" type="image/svg+xml" sizes="any" href="/assets/favicon-20261130.svg">
<link rel="shortcut icon" href="/favicon.ico?v=20261130">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=20261130">
<!-- /Site icons -->`;
const previewImage = base + '/assets/social-preview-20261127.png';
function socialTags(title, description) {
  return `<!-- Social preview -->
<meta property="og:image" content="${previewImage}">
<meta property="og:image:secure_url" content="${previewImage}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Best of Shark Tank. You have yourself a deal. Orange background with a yellow highlight and sparkles.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${previewImage}">
<meta name="twitter:image:alt" content="Best of Shark Tank. You have yourself a deal.">
<!-- /Social preview -->`;
}
const list = {
  '@type': 'ItemList', '@id': base + '/#catalog',
  name: 'Best of Shark Tank product edit', numberOfItems: products.length,
  itemListElement: products.map((p, i) => ({'@type': 'ListItem', position: i + 1,
    name: p.name, description: p.description, url: `${base}/#product-${p.id}`}))
};
let homepage = fs.readFileSync(file, 'utf8');
homepage = homepage.replace(/<!-- Site icons -->[\s\S]*?<!-- \/Site icons -->/, '');
homepage = homepage.replace('</head>', iconTags + '</head>');
homepage = homepage.replace(/<!-- Social preview -->[\s\S]*?<!-- \/Social preview -->/, '');
homepage = homepage.replace('</head>', socialTags('Best of Shark Tank | Shark Tank Products on Amazon', 'An independent edit of Shark Tank products, the Sharks, and the stories behind each find. Shop the discoveries on Amazon.') + '</head>');
homepage = homepage.replace(/<script id="catalog-schema" type="application\/ld\+json">[\s\S]*?<\/script>/, '');
homepage = homepage.replace('</head>', `<script id="catalog-schema" type="application/ld+json">${json({'@context': 'https://schema.org', ...list})}</script></head>`);
fs.writeFileSync(file, homepage);

const questions = [
  ['What is Best of Shark Tank?', 'Best of Shark Tank is an independent edit of products and brands that appeared on Shark Tank. It is built by Joy and links to Amazon listings.'],
  ['Did every brand in the edit get a completed investment?', 'No. The edit includes investor-backed brands and brands categorized as no deal in the Tank. An on-air offer does not necessarily become a completed investment. The main catalog includes a no-deal filter.'],
  ['Are these the exact products pitched on Shark Tank?', 'The edit includes products from brands that appeared on the show, including later products. Ring Car Alarm is a later Ring product, not the product pitched on the show. Product photos illustrate the brand; check the Amazon listing for the exact model, style, size, and contents.'],
  ['Is this an official Shark Tank store?', 'No. Best of Shark Tank is not affiliated with Shark Tank, ABC, Amazon, or any investor. As an Amazon Associate, Joy earns from qualifying purchases. Prices and availability are shown by Amazon.']
];
const guideSchema = {'@context': 'https://schema.org', '@type': 'CollectionPage',
  '@id': base + '/guide/#page', url: base + '/guide/', name: 'Shark Tank product guide',
  isPartOf: {'@id': base + '/#website'}, author: {'@type': 'Person', name: 'Joy', url: 'https://x.com/joygracia'},
  mainEntity: list};
const entries = products.map(p => `<section id="${escape(p.id)}"><p class="category">${escape(p.category)}</p><h2>${escape(p.name)}</h2><p>${escape(p.description)}</p><p>${escape(p.sharkLabel || (p.sharks.length > 1 ? 'THE INVESTING SHARKS' : 'THE INVESTING SHARK'))}: ${escape(p.shark)}</p>${p.story ? `<p>${escape(p.story)}</p>` : ''}${quotes[p.id] ? `<blockquote><p>“${escape(quotes[p.id].text)}”</p></blockquote>` : ''}<p><a href="/#product-${escape(p.id)}">View in the edit</a> · <a href="${escape(p.affiliateUrl)}" rel="sponsored noopener" target="_blank">Shop on Amazon</a></p></section>`).join('\n');
const styles = `:root{color-scheme:light}*{box-sizing:border-box}html{scroll-padding-top:24px}body{margin:0;background:#f8f6ed;color:#20221d;font:18px/1.65 system-ui,sans-serif}header{padding:20px max(5vw,20px);border-bottom:1px solid}a{color:inherit;text-underline-offset:4px}a:focus-visible{outline:3px solid #2849dc;outline-offset:5px}header a{display:inline-flex;min-height:44px;align-items:center;font-weight:900;text-decoration:none}main{max-width:920px;margin:auto;padding:48px max(5vw,20px)}h1{font-size:clamp(38px,7vw,68px);line-height:1.05;letter-spacing:-.04em}h2{font-size:26px;line-height:1.2}h3{font-size:21px}.intro{background:#e9ff68;padding:24px}.category{font-size:14px;text-transform:uppercase;letter-spacing:.08em}nav{display:flex;flex-wrap:wrap;gap:8px 20px;margin:32px 0}nav a{display:inline-flex;min-height:44px;align-items:center}section{border-top:1px solid #cccabf;padding:24px 0;scroll-margin-top:24px}footer{padding:24px max(5vw,20px);background:#2849dc;color:white;font-size:16px}footer p{max-width:920px;margin:auto}section p a{display:inline-block;min-height:44px;padding-block:7px}`;
const analytics = homepage.match(/<script>\n\/\/ The public project token[\s\S]*?<\/script>/)?.[0] || '';
const guide = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Shark Tank Product Guide | Best of Shark Tank</title><meta name="description" content="Explore the ${products.length} products in Best of Shark Tank, their listed Shark associations, and how this independent Amazon affiliate edit works."><link rel="canonical" href="${base}/guide/"><meta name="robots" content="index,follow,max-image-preview:large"><script type="application/ld+json">${json(guideSchema)}</script><meta property="og:type" content="website"><meta property="og:site_name" content="Best of Shark Tank"><meta property="og:title" content="Shark Tank Product Guide | Best of Shark Tank"><meta property="og:description" content="Explore the ${products.length} finds in the independent Shark Tank edit."><meta property="og:url" content="${base}/guide/">${socialTags("Shark Tank Product Guide | Best of Shark Tank", `Explore the ${products.length} finds in the independent Shark Tank edit.`)}${iconTags}<style>${styles}</style>${analytics}</head><body><header><a href="/">BEST OF SHARK TANK</a></header><main><p class="category">THE INDEPENDENT SHARK TANK EDIT</p><h1>Shark Tank product guide</h1><div class="intro"><p>Explore the ${products.length} finds in the edit, from home upgrades and kitchen tools to things to wear, make, and take along.</p><p>By <a href="https://x.com/joygracia">Joy</a>. Brand associations describe the catalog’s Shark Tank connection; they do not imply sponsorship or a guaranteed completed investment.</p></div><nav aria-label="Products in this guide">${products.map(p => `<a href="#${escape(p.id)}">${escape(p.name)}</a>`).join('')}</nav>${entries}<section id="questions"><h2>About the edit</h2>${questions.map(([q,a]) => `<h3>${escape(q)}</h3><p>${escape(a)}</p>`).join('')}</section><p><a href="/#finds">Explore the full edit</a></p></main><footer><p>As an Amazon Associate I earn from qualifying purchases. Best of Shark Tank is an independent edit and is not affiliated with Shark Tank, ABC, Amazon, or any investor.</p></footer></body></html>`;
fs.mkdirSync(path.join(dist, 'guide'), {recursive: true});
fs.writeFileSync(path.join(dist, 'guide/index.html'), guide);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url><url><loc>${base}/guide/</loc></url></urlset>\n`);
console.log('Generated linked product guide, catalog schema, and two-page sitemap.');
