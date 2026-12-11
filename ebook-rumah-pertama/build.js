// Build: concatenates parts/*.html into index.html, then renders PDF + page previews.
// Usage: node build.js [--png]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const dir = __dirname;
const parts = fs.readdirSync(path.join(dir, 'parts')).filter(f => f.endsWith('.html')).sort();
let html = parts.map(f => fs.readFileSync(path.join(dir, 'parts', f), 'utf8')).join('\n');
html += `
<script>
// Fill table-of-contents page numbers from the actual page positions.
const pages=[...document.querySelectorAll('.page')];
document.querySelectorAll('.toc a').forEach(a=>{
  const t=document.getElementById(a.dataset.ref); if(!t) return;
  const p=t.closest('.page'); a.querySelector('.tp').textContent=pages.indexOf(p)+1;
});
</script>
</body></html>`;
fs.writeFileSync(path.join(dir, 'index.html'), html);
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 });
  await pg.goto('file://' + path.join(dir, 'index.html'));
  await pg.evaluate(() => document.fonts.ready);
  const over = await pg.evaluate(() => [...document.querySelectorAll('.page')].map((p, i) => {
    // content must end above the footer zone (bottom padding)
    const pb = p.getBoundingClientRect().bottom - 15 * 3.78;
    let max = 0;
    p.querySelectorAll('*').forEach(e => { if (e.closest('.cv-art,.cv-badges,.cv-foot,.chead,.cl-art')) return; const r = e.getBoundingClientRect(); if (r.height && r.bottom > max) max = r.bottom; });
    return { page: i + 1, overflowPx: Math.round(max - pb) };
  }).filter(x => x.overflowPx > 0));
  console.log('pages:', await pg.locator('.page').count(), 'overflow:', JSON.stringify(over));
  await pg.pdf({ path: path.join(dir, 'First_Home_Buyer_Malaysia_Edition.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (process.argv.includes('--png')) {
    const out = process.argv[process.argv.indexOf('--png') + 1] || '/tmp';
    const n = await pg.locator('.page').count();
    for (let i = 0; i < n; i++) await pg.locator('.page').nth(i).screenshot({ path: `${out}/p${String(i + 1).padStart(2, '0')}.png` });
  }
  await b.close();
})();
