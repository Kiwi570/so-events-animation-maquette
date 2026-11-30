// node _outils/capture.mjs /chemin sortie-prefixe [largeur hauteur] [--plein] [--etapes n]
import { chromium } from 'playwright';
const [,, chemin = '/', sortie = '/tmp/cap', w = '1440', h = '900', ...reste] = process.argv;
const plein = reste.includes('--plein');
const iE = reste.indexOf('--etapes'); const etapes = iE >= 0 ? +reste[iE + 1] : 0;
const b = await chromium.launch();
const mobile = +w < 761;
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
const erreurs = [];
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') erreurs.push(m.type() + ': ' + m.text()); });
p.on('pageerror', (e) => erreurs.push('pageerror: ' + e.message));
p.on('requestfailed', (r) => erreurs.push('échec: ' + r.url()));
p.on('response', (r) => { if (r.status() >= 400) erreurs.push(r.status() + ' ' + r.url()); });
await p.goto('http://localhost:4173' + chemin, { waitUntil: 'load' });
await p.waitForTimeout(3600);
await p.screenshot({ path: sortie + '-0.jpg', type: 'jpeg', quality: 70 });
if (etapes) {
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let i = 1; i <= etapes; i++) {
    await p.evaluate((y) => window.scrollTo(0, y), Math.round((H - +h) * i / etapes));
    await p.waitForTimeout(1100);
    await p.screenshot({ path: `${sortie}-${i}.jpg`, type: 'jpeg', quality: 70 });
  }
}
if (plein) {
  // tout afficher : défiler doucement jusqu'en bas pour déclencher les apparitions
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 400) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(120); }
  await p.waitForTimeout(800);
  await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500);
  await p.screenshot({ path: sortie + '-plein.jpg', type: 'jpeg', quality: 60, fullPage: true });
}
console.log(erreurs.length ? erreurs.join('\n') : 'aucune erreur');
await b.close();
