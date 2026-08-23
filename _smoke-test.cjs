const { chromium } = require('playwright');

const BASE = 'http://localhost:4173';
const routes = [
  'overview', 'explore', 'patterns', 'dna', 'atlas', 'compare',
  'teardown', 'timeline', 'collections', 'questions',
  'domains', 'technologies', 'mediums',
  'project/prathyusha-0', 'project/deeptamdas-0', 'project/devyanism-0'
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const report = [];

  for (const route of routes) {
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];
    const onConsole = msg => { if (msg.type() === 'error') consoleErrors.push(msg.text().slice(0, 200)); };
    const onPageError = err => pageErrors.push(String(err).slice(0, 200));
    const onResponse = resp => { if (resp.status() >= 400) failedRequests.push(resp.status() + ' ' + resp.url().slice(0, 120)); };

    page.on('console', onConsole);
    page.on('pageerror', onPageError);
    page.on('response', onResponse);

    let textLength = 0;
    let h1 = '';
    try {
      await page.goto(`${BASE}/${route}`, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(800);
      textLength = (await page.evaluate(() => document.querySelector('.main-content')?.innerText?.length || 0));
      h1 = await page.evaluate(() => document.querySelector('.main-content h1, .main-content h2')?.textContent?.trim()?.slice(0, 60) || '(no heading)');
    } catch (e) {
      pageErrors.push('NAV FAIL: ' + String(e).slice(0, 150));
    }

    report.push({
      route,
      ok: pageErrors.length === 0 && consoleErrors.length === 0,
      textLength,
      h1,
      consoleErrors,
      pageErrors,
      failedRequests
    });

    page.off('console', onConsole);
    page.off('pageerror', onPageError);
    page.off('response', onResponse);
  }

  await browser.close();

  for (const r of report) {
    const flag = r.ok ? 'OK  ' : 'FAIL';
    console.log(`[${flag}] /${r.route}  text=${r.textLength}  h1="${r.h1}"`);
    if (r.consoleErrors.length) r.consoleErrors.forEach(e => console.log('   CONSOLE:', e));
    if (r.pageErrors.length) r.pageErrors.forEach(e => console.log('   PAGEERR:', e));
    if (r.failedRequests.length) r.failedRequests.forEach(e => console.log('   REQ:', e));
  }
})();
