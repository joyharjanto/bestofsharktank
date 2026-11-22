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
vm.runInNewContext(source.slice(0, end), {document});
assert.equal(cards.length, 18, 'Expected all 18 catalog cards');
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const markup = cards.map(card => `<article class="card" data-id="${escape(card.dataset.id)}">${card.innerHTML}</article>`).join('\n');
const file = path.join(dist, 'index.html');
const html = fs.readFileSync(file, 'utf8');
const pattern = /(<div class="grid" id="grid">)[\s\S]*?(<\/div><div id="empty")/;
assert(pattern.test(html), 'Cannot locate catalog container');
fs.writeFileSync(file, html.replace(pattern, (_, start, end) => start + markup + end));
console.log(`Pre-rendered ${cards.length} product cards into index.html.`);
