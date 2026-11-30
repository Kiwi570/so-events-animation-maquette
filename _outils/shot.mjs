import { chromium } from 'playwright';
const [,, url, out, w] = process.argv;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w || 1440, height: 900 } });
await p.goto(url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
await p.screenshot({ path: out, fullPage: true, type: 'jpeg', quality: 80 }); await b.close();
