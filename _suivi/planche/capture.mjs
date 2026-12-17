import { chromium } from 'playwright';
const [src, out, w] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w || 1560, height: 900 }, deviceScaleFactor: 1 });
await p.goto('file://' + src); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: out, fullPage: true, type: 'jpeg', quality: 85 }); await b.close();
