const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const sites = [
  { id: 'prathyusha', url: 'https://prathyusha.in/' },
  { id: 'deeptamdas', url: 'https://deeptamdas.com/' },
  { id: 'pallaviatwork', url: 'https://www.pallaviatwork.com/' },
  { id: 'pranjalm', url: 'https://pranjalm.myportfolio.com/' },
  { id: 'sarikak', url: 'https://sarikak.com/work' },
  { id: 'devyanism', url: 'https://devyanism.framer.website/' },
  { id: 'mandritadesigns', url: 'https://mandritadesigns.in/work' },
  { id: 'sunayanadwork', url: 'https://sunayanadwork.framer.website/' }
];

const outputDir = __dirname;
const screenshotDir = path.join(outputDir, 'screenshots');
fs.mkdirSync(screenshotDir, { recursive: true });
for (const file of fs.readdirSync(screenshotDir)) {
  if (file.endsWith('.png')) fs.unlinkSync(path.join(screenshotDir, file));
}

function safeFileName(value) {
  return value.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
}

async function settle(page) {
  try {
    await page.waitForLoadState('networkidle', { timeout: 12000 });
  } catch (_) {
    await page.waitForTimeout(2500);
  }
  await page.evaluate(async () => {
    await new Promise(resolve => {
      let y = 0;
      const step = () => {
        y += Math.max(400, window.innerHeight * 0.8);
        window.scrollTo(0, y);
        if (y >= document.body.scrollHeight) {
          window.scrollTo(0, 0);
          resolve();
        } else {
          setTimeout(step, 100);
        }
      };
      step();
    });
  });
  await page.waitForTimeout(700);
}

async function inspect(page) {
  return page.evaluate(() => {
    const clean = value => (value || '').replace(/\s+/g, ' ').trim();
    const visible = element => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
    };
    const text = clean(document.body.innerText);
    const links = Array.from(document.querySelectorAll('a[href]')).map(a => ({
      text: clean(a.innerText || a.getAttribute('aria-label')),
      href: a.href,
      external: a.origin !== location.origin
    })).filter(link => link.href);
    const workLinks = links.filter(link => /work|project|case|study|archive|selected/i.test(`${link.text} ${link.href}`));
    const interactive = Array.from(document.querySelectorAll('button, [role="button"], input, select, textarea, video, audio, canvas')).filter(visible).map(el => ({
      tag: el.tagName.toLowerCase(),
      text: clean(el.innerText || el.getAttribute('aria-label') || el.getAttribute('placeholder')),
      type: el.getAttribute('type') || null
    }));
    const styles = element => {
      if (!element) return null;
      const style = getComputedStyle(element);
      return {
        family: style.fontFamily,
        size: style.fontSize,
        weight: style.fontWeight,
        lineHeight: style.lineHeight,
        color: style.color,
        background: style.backgroundColor
      };
    };
    const h1 = document.querySelector('h1');
    const body = document.body;
    return {
      url: location.href,
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content || '',
      lang: document.documentElement.lang || '',
      viewport: { width: window.innerWidth, height: window.innerHeight },
      page: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
      headings: Array.from(document.querySelectorAll('h1,h2,h3')).map(el => ({ level: el.tagName.toLowerCase(), text: clean(el.innerText) })).filter(item => item.text).slice(0, 80),
      navText: clean(document.querySelector('nav')?.innerText),
      bodyText: text.slice(0, 24000),
      links: links.slice(0, 160),
      workLinks: workLinks.slice(0, 30),
      images: Array.from(document.images).map(img => ({ src: img.currentSrc || img.src, alt: clean(img.alt), width: img.naturalWidth, height: img.naturalHeight, loading: img.loading })).slice(0, 160),
      interactive,
      media: { videos: document.querySelectorAll('video').length, canvases: document.querySelectorAll('canvas').length, iframes: document.querySelectorAll('iframe').length },
      typography: { h1: styles(h1), body: styles(body) },
      customFonts: Array.from(document.fonts).map(font => ({ family: font.family, status: font.status })).slice(0, 30)
    };
  });
}

async function capturePage(browser, site, targetUrl, label, result) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', error => errors.push(`pageerror: ${error.message}`));
  page.on('console', message => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  const record = { requestedUrl: targetUrl, label, status: 'error', errors };
  try {
    const response = await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await settle(page);
    record.httpStatus = response?.status() || null;
    record.data = await inspect(page);
    record.status = 'ok';
    await page.screenshot({ path: path.join(screenshotDir, `${site.id}-${label}-desktop.png`), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotDir, `${site.id}-${label}-mobile.png`), fullPage: true });
  } catch (error) {
    record.error = error.message;
    try { record.data = await inspect(page); } catch (_) {}
  }
  result.pages.push(record);
  await page.close();
  return record;
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const results = [];
  for (const site of sites) {
    const result = { id: site.id, seedUrl: site.url, capturedAt: new Date().toISOString(), pages: [] };
    const home = await capturePage(browser, site, site.url, 'home', result);
    const candidates = home.data?.workLinks || [];
    const unique = [];
    for (const candidate of candidates) {
      const normalizedHref = candidate.href.split('#')[0];
      if (candidate.external || !normalizedHref || unique.some(item => item.href === normalizedHref)) continue;
      if (normalizedHref === home.data?.url?.split('#')[0] || normalizedHref === site.url.split('#')[0]) continue;
      candidate.href = normalizedHref;
      unique.push(candidate);
    }
    for (const candidate of unique.slice(0, 4)) {
      await capturePage(browser, site, candidate.href, `work-${safeFileName(candidate.text || candidate.href).slice(0, 40) || 'page'}`, result);
    }
    results.push(result);
    console.log(`${site.id}: ${result.pages.filter(page => page.status === 'ok').length}/${result.pages.length} pages captured`);
  }
  await browser.close();
  fs.writeFileSync(path.join(outputDir, 'capture.json'), JSON.stringify({ capturedAt: new Date().toISOString(), sites: results }, null, 2));
  console.log(`Wrote ${path.join(outputDir, 'capture.json')}`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
