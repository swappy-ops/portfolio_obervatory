/* Live website inspector for Portfolio Observatory research.
 * Modes:
 *   node website-inspect.cjs discover            -> link inventories per site
 *   node website-inspect.cjs targets             -> writes research/targets.json (auto-picked, editable)
 *   node website-inspect.cjs crawl <siteId>      -> deep inspect one site per research/targets.json
 * Output root: portfolio-observatory/research/
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('./node_modules/playwright');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'portfolio-observatory', 'research');
const SHOTS = path.join(OUT, 'shots');
const portoole = require(path.join(ROOT, 'portoole-data.json'));
const capture = require(path.join(ROOT, 'capture.json'));

const SITES = capture.sites.map(s => ({
  id: s.id,
  seed: s.seedUrl,
  capturedPages: s.pages.map(p => ({ label: p.label, url: p.requestedUrl }))
}));

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
const NAVISH = /^(#|mailto:|tel:|javascript:)/i;
const MEDIA_RE = /\.(png|jpe?g|gif|webp|svg|ico|css|js|pdf|zip|mp4|webm)(\?|$)/i;
const SKIP_WORDS = /(about|resume|contact|privacy|terms|login|admin|cdn\.|fonts\.|googleapis|gstatic)/i;

function ensure(p) { fs.mkdirSync(p, { recursive: true }); }
function jlog(file, obj) { ensure(path.dirname(file)); fs.writeFileSync(file, JSON.stringify(obj, null, 1)); }
const sleep = ms => new Promise(r => setTimeout(r, ms));

function normUrl(u) {
  try { const x = new URL(u); x.hash = ''; return x.toString().replace(/\/$/, ''); } catch { return null; }
}
function sameHost(a, b) { try { return new URL(a).host.replace(/^www\./, '') === new URL(b).host.replace(/^www\./, ''); } catch { return false; } }

async function settle(page) {
  await page.waitForLoadState('load', { timeout: 45000 }).catch(() => {});
  await sleep(1200);
  // slow autoscroll to trigger lazy loading
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 220));
    }
    window.scrollTo(0, document.body.scrollHeight);
  });
  await sleep(900);
}

async function pageReport(page, url) {
  return await page.evaluate(() => {
    const vis = el => { if (!el) return false; const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
    const txt = el => (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 120);
    const navRe = /^(#|mailto:|tel:|javascript:)/i;
    const links = [...document.querySelectorAll('a[href]')].map(a => ({ text: txt(a), href: a.href })).filter(l => l.href && !navRe.test(l.href));
    const vids = [...document.querySelectorAll('video')].map(v => ({
      src: v.currentSrc || v.src || null, sources: [...v.querySelectorAll('source')].map(s => s.src),
      paused: v.paused, muted: v.muted, loop: v.loop, autoplay: v.autoplay,
      w: v.videoWidth || null, h: v.videoHeight || null,
      area: (() => { const r = v.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); })()
    }));
    const iframes = [...document.querySelectorAll('iframe')].map(f => {
      let kind = 'unknown';
      const s = (f.src || '');
      if (/youtube|youtu\.be/.test(s)) kind = 'youtube';
      else if (/vimeo/.test(s)) kind = 'vimeo';
      else if (/framer|prototype|invision|marvelapp|figma|axure/.test(s)) kind = 'prototype-embed';
      else if (!s) kind = 'empty';
      const r = f.getBoundingClientRect();
      return { src: s.slice(0, 160) || null, kind, visible: r.width > 50 && r.height > 50, area: Math.round(r.width) + 'x' + Math.round(r.height) };
    });
    const canvases = [...document.querySelectorAll('canvas')].map(c => { const r = c.getBoundingClientRect(); return { area: Math.round(r.width) + 'x' + Math.round(r.height) }; });
    const bgs = [...document.querySelectorAll('*')].filter(el => {
      const s = getComputedStyle(el); return s.backgroundImage && s.backgroundImage.includes('url(');
    }).length;
    const imgs = [...document.querySelectorAll('img')].map(i => {
      const r = i.getBoundingClientRect();
      return { src: (i.currentSrc || i.src || '').slice(0, 140), alt: (i.alt || '').slice(0, 80), loaded: i.complete && i.naturalWidth > 0, vw: Math.round(r.width), vh: Math.round(r.height) };
    });
    const heads = [...document.querySelectorAll('h1,h2,h3,h4')].filter(vis).map(h => ({ level: h.tagName.toLowerCase(), text: txt(h) }));
    const navEls = [...document.querySelectorAll('header a, nav a, [class*="menu"] a, [role="navigation"] a')].filter(vis).map(a => txt(a)).filter(Boolean);
    // sticky nav probe placeholder replaced outside
    const bodyLen = (document.body.innerText || '').length;
    const sections = [...document.querySelectorAll('section, [class*="section"], article')].filter(vis).length;
    const buttons = [...document.querySelectorAll('button,[role="button"],[class*="filter"] button,[class*="Filter"] button')].filter(vis).map(b => txt(b)).filter(Boolean).slice(0, 40);
    const cursor = getComputedStyle(document.body).cursor;
    const firstImg = imgs.find(i => i.loaded && i.vw > 0);
    return {
      finalUrl: location.href, title: document.title, lang: document.documentElement.lang || null,
      description: (document.querySelector('meta[name="description"]') || {}).content || null,
      scrollHeight: Math.max(document.body.scrollHeight, document.documentElement.scrollHeight),
      innerW: window.innerWidth, innerH: window.innerHeight,
      linkCount: links.length, links: links.slice(0, 400),
      videos: vids, iframes, canvases, bgImageNodes: bgs,
      images: imgs, imageCount: imgs.length, loadedImages: imgs.filter(i => i.loaded).length,
      headings: heads, navTexts: [...new Set(navEls)].slice(0, 60),
      bodyTextLength: bodyLen, sections, buttonTexts: buttons,
      customCursorDeclared: cursor !== 'auto'
    };
  });
}

async function stickyProbe(page) {
  return await page.evaluate(async () => {
    const cands = ['header', 'nav', '[class*="navbar"]', '[class*="nav"]', '[class*="header"]'];
    let nav = null;
    for (const sel of cands) { const el = document.querySelector(sel); if (el && el.getBoundingClientRect().height > 20) { nav = el; break; } }
    const posBefore = nav ? getComputedStyle(nav).position : null;
    window.scrollTo(0, 1800); await new Promise(r => setTimeout(r, 500));
    const stillVisible = nav ? nav.getBoundingClientRect().top >= 0 && nav.getBoundingClientRect().height > 10 : false;
    window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 300));
    return { navFound: !!nav, position: posBefore, staysVisibleAfterScroll: stillVisible };
  });
}

async function hoverProbe(page) {
  // find candidate project cards: anchors/divs containing an image, mid-size
  const res = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll('a, [class*="card"], [class*="project"], [class*="work"], li')]
      .filter(n => n.querySelector('img') && n.getBoundingClientRect().width > 150 && n.getBoundingClientRect().width < 900)
      .slice(0, 12).map((n, i) => {
        n.setAttribute('data-hoverprobe', 'i' + i);
        const s = getComputedStyle(n);
        return { sel: '[data-hoverprobe="i' + i + '"]', before: { transform: s.transform, opacity: s.opacity, filter: s.filter, boxShadow: s.boxShadow } };
      });
    return nodes;
  });
  const out = [];
  for (const c of res.slice(0, 6)) {
    try {
      const el = page.locator(c.sel).first();
      await el.scrollIntoViewIfNeeded();
      await el.hover({ timeout: 3000 });
      await sleep(450);
      const after = await page.evaluate(sel => {
        const n = document.querySelector(sel); const s = getComputedStyle(n);
        return { transform: s.transform, opacity: s.opacity, filter: s.filter, boxShadow: s.boxShadow };
      }, c.sel);
      const changed = JSON.stringify(after) !== JSON.stringify(c.before);
      out.push({ ...c.before, after, changed });
    } catch (e) { out.push({ error: String(e).slice(0, 80) }); }
  }
  await page.evaluate(() => [...document.querySelectorAll('[data-hoverprobe]')].forEach(n => n.removeAttribute('data-hoverprobe')));
  return out;
}

async function filterProbe(page) {
  const btns = await page.evaluate(() => {
    return [...document.querySelectorAll('button, [role="button"], a[class*="filter"], span[class*="filter"], div[class*="filter"] > *')]
      .map(b => (b.innerText || '').trim())
      .filter(t => t && t.length < 30 && /^(all|filter|sort|view|\d{4}|ux|ui|research|service|product|design|graphic|play|projects|featured|architecture|physical|digital)$/i.test(t))
      .slice(0, 12);
  });
  if (!btns.length) return { filterCandidates: [], tested: false };
  const beforeCount = await page.evaluate(() => document.querySelectorAll('img').length);
  let clicked = null, afterCount = beforeCount, urlChanged = false;
  for (const label of btns.slice(0, 3)) {
    try {
      const loc = page.locator(`button:has-text("${label}"), [role="button"]:has-text("${label}")`).first();
      await loc.click({ timeout: 2500 });
      clicked = label; await sleep(700);
      urlChanged = !page.url().match(/#/) === false ? false : false;
      break;
    } catch (e) { /* try next */ }
  }
  if (clicked) {
    afterCount = await page.evaluate(() => document.querySelectorAll('img').length);
  }
  return { filterCandidates: btns, tested: !!clicked, clickedLabel: clicked, imageCountBefore: beforeCount, imageCountAfter: afterCount };
}

async function shoot(page, dir, base) {
  ensure(dir);
  await page.screenshot({ path: path.join(dir, base + '-full.png'), fullPage: true }).catch(e => console.log('shot-fp', base, String(e).slice(0, 60)));
  // viewport segments at 0, 1x, 2x, 3x scroll
  const H = page.viewportSize().height;
  const max = await page.evaluate(() => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight));
  const offs = [0, H, H * 2, H * 3].filter(y => y < max);
  for (let i = 0; i < offs.length; i++) {
    await page.evaluate(y => window.scrollTo(0, y), offs[i]).catch(() => {});
    await sleep(350);
    await page.screenshot({ path: path.join(dir, `${base}-seg${i}.png`) }).catch(() => {});
  }
  await page.evaluate(() => window.scrollTo(0, 0));
}

async function mobileMenuProbe(browser, url, dir, base) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, userAgent: UA });
  const p = await ctx.newPage();
  try {
    await p.goto(url, { waitUntil: 'load', timeout: 45000 }); await sleep(1200);
    const info = await p.evaluate(() => {
      const cand = [...document.querySelectorAll('button, [role="button"], div[class*="menu"], span')].filter(el =>
        (el.getAttribute('aria-label') || '').match(/menu/i) ||
        (el.className && typeof el.className === 'string' && el.className.match(/burger|hamburger|menu(-|_)icon|nav-toggle/i)));
      const vis = cand.filter(el => { const r = el.getBoundingClientRect(); return r.width > 0; });
      return { hamburgerFound: vis.length > 0, ariaLabels: vis.map(v => v.getAttribute('aria-label')).filter(Boolean).slice(0, 3) };
    });
    let opened = null;
    if (info.hamburgerFound) {
      try {
        const loc = p.locator('[aria-label*="menu" i], [class*="burger"], [class*="hamburger"], [class*="nav-toggle"]').first();
        await loc.click({ timeout: 3000 }); await sleep(800); opened = true;
        ensure(dir);
        await p.screenshot({ path: path.join(dir, base + '-mobile-menu.png') }).catch(() => {});
        info.menuItems = await p.evaluate(() => [...document.querySelectorAll('[class*="menu"] a, nav a, [role="dialog"] a')].map(a => (a.innerText || '').trim()).filter(Boolean).slice(0, 25));
        await p.keyboard.press('Escape'); await sleep(300);
      } catch (e) { opened = false; }
    }
    ensure(dir);
    await p.screenshot({ path: path.join(dir, base + '-mobile-top.png') }).catch(() => {});
    return { ...info, menuOpened: opened };
  } catch (e) {
    return { error: String(e).slice(0, 120) };
  } finally { await ctx.close(); }
}

// ---------------- discover ----------------
async function discover() {
  const browser = await chromium.launch({ headless: true });
  const results = {};
  for (const site of SITES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, userAgent: UA });
    const page = await ctx.newPage();
    const seen = new Set();
    const queue = [{ url: site.seed, label: 'seed' }];
    const inv = [];
    try {
      while (queue.length && inv.length < 120) {
        const { url } = queue.shift();
        const n = normUrl(url); if (!n || seen.has(n)) continue; seen.add(n);
        try {
          await page.goto(n, { waitUntil: 'load', timeout: 40000 });
          await settle(page);
          const rep = await pageReport(page, n);
          for (const l of rep.links) {
            const ln = normUrl(l.href);
            if (!ln || seen.has(ln)) continue;
            if (!sameHost(ln, site.seed)) continue;
            if (MEDIA_RE.test(ln) || SKIP_WORDS.test(ln)) continue;
            seen.add(ln);
            inv.push({ url: ln, text: l.text });
          }
        } catch (e) { console.log(site.id, 'goto fail', n, String(e).slice(0, 60)); }
      }
    } finally { await ctx.close(); }
    results[site.id] = inv;
    console.log(site.id, 'discovered', inv.length, 'internal urls');
    jlog(path.join(OUT, 'discovered', site.id + '.json'), inv);
  }
  await browser.close();
  jlog(path.join(OUT, 'discover-done.json'), { at: new Date().toISOString() });
}

// ---------------- targets ----------------
function buildTargets() {
  const targets = {};
  for (const site of SITES) {
    const discPath = path.join(OUT, 'discovered', site.id + '.json');
    let disc = fs.existsSync(discPath) ? JSON.parse(fs.readFileSync(discPath, 'utf8')) : [];
    const recTitles = (portoole.portfolios.find(p => p.id === site.id) || { projects: [] }).projects.map(p => p.title.toLowerCase());
    const stop = new Set();
    site.capturedPages.forEach(p => stop.add(normUrl(p.url)));
    const scored = disc.map(l => {
      const t = l.text.toLowerCase();
      const pathPart = (() => { try { return new URL(l.url).pathname.toLowerCase(); } catch { return ''; } })();
      let score = 0;
      for (const rt of recTitles) {
        const words = rt.split(/\s+/).filter(w => w.length > 3);
        const hitWords = words.filter(w => t.includes(w) || decodeURIComponent(pathPart).includes(w)).length;
        if (words.length && hitWords / words.length >= 0.5) score += 10 + hitWords;
      }
      if (/\/(work|projects|project|case|portfolio)/.test(pathPart)) score += 2;
      if (stop.has(normUrl(l.url))) score -= 100;
      return { ...l, score };
    }).filter(l => l.score > -50);
    scored.sort((a, b) => b.score - a.score);
    const projPages = []; const usedUrls = new Set();
    for (const l of scored) {
      const n = normUrl(l.url);
      if (usedUrls.has(n)) continue;
      usedUrls.add(n);
      projPages.push({ url: l.url, label: l.text.replace(/[^a-z0-9]+/gi, '-').slice(0, 60).toLowerCase() || 'proj', matchScore: l.score });
      if (projPages.length >= 5) break;
    }
    const indexPages = site.capturedPages.filter(p => /work|passion|projects|non-projects|main-page|home-page/i.test(p.url))
      .map(p => ({ url: p.url, label: p.label }));
    targets[site.id] = { home: { url: site.seed, label: 'home' }, indexes: indexPages, projects: projPages };
  }
  jlog(path.join(OUT, 'targets.json'), targets);
  console.log('targets written');
  for (const k of Object.keys(targets)) console.log(k, 'idx:', targets[k].indexes.length, 'proj:', targets[k].projects.length);
}

// ---------------- crawl ----------------
async function crawl(siteId) {
  const targets = JSON.parse(fs.readFileSync(path.join(OUT, 'targets.json'), 'utf8'));
  const T = targets[siteId];
  if (!T) { console.log('no targets for', siteId); process.exit(1); }
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, userAgent: UA });
  const page = await ctx.newPage();
  const consoleErrs = [];
  page.on('console', m => { if (m.type() === 'error') consoleErrs.push(m.text().slice(0, 120)); });
  page.on('requestfailed', r => consoleErrs.push('REQFAIL ' + r.url().slice(0, 100)));

  const jobs = [T.home, ...T.indexes, ...T.projects];
  const reports = {};
  for (const job of jobs) {
    const key = job.label || 'page';
    try {
      console.log(siteId, '->', key, job.url);
      await page.goto(job.url, { waitUntil: 'load', timeout: 50000 });
      await settle(page);
      const rep = await pageReport(page, job.url);
      rep.stickyNav = await stickyProbe(page);
      rep.hoverTests = job === T.home || T.indexes.some(i => i.label === job.label) ? await hoverProbe(page) : undefined;
      rep.filterTest = T.indexes.some(i => i.label === job.label) ? await filterProbe(page) : undefined;
      rep.consoleErrors = consoleErrs.splice(0).slice(0, 10);
      reports[key] = rep;
      await shoot(page, path.join(SHOTS, siteId), key.slice(0, 40));
      jlog(path.join(OUT, 'crawl', siteId + '.json'), reports);
    } catch (e) {
      console.log('FAIL', siteId, key, String(e).slice(0, 100));
      reports[key] = { url: job.url, error: String(e).slice(0, 200) };
    }
  }
  // mobile menu on home
  try {
    reports._mobileMenu = await mobileMenuProbe(browser, T.home.url, path.join(SHOTS, siteId), 'home');
  } catch (e) { reports._mobileMenu = { error: String(e).slice(0, 100) }; }
  jlog(path.join(OUT, 'crawl', siteId + '.json'), reports);
  await browser.close();
  console.log('DONE', siteId, Object.keys(reports).length, 'pages');
}

const mode = process.argv[2] || 'discover';
if (mode === 'discover') discover().then(() => console.log('DISCOVER DONE'));
else if (mode === 'targets') buildTargets();
else if (mode === 'crawl') crawl(process.argv[3]).then(() => console.log('CRAWL DONE'));
else console.log('modes: discover | targets | crawl <siteId>');
