const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0,150)));
  for (const route of ['project/proj-1','project/proj-50','timeline','collections']) {
    await page.goto('http://localhost:4173/' + route, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(600);
    const len = await page.evaluate(() => document.querySelector('.main-content')?.innerText?.length || 0);
    const h1 = await page.evaluate(() => document.querySelector('.main-content h1')?.textContent?.trim()?.slice(0,60) || '(none)');
    console.log('/' + route + ' text=' + len + ' h1="' + h1 + '"');
  }
  console.log('pageerrors:', JSON.stringify(errs));
  await browser.close();
})();
