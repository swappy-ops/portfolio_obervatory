const c = require('./capture.json');
for (const s of c.sites) {
  console.log('\n########## ' + s.id + ' ##########');
  const seen = new Set();
  for (const p of s.pages) {
    const t = p.data.bodyText || '';
    // sentences containing weeks/months/years
    const matches = t.match(/[^.]*?\b(?:\d+\s*(?:weeks?|months?)\b|\b20\d{2}\b)[^.]*?/g) || [];
    for (const m of matches) {
      const key = m.trim().slice(0, 80);
      if (!seen.has(key)) { seen.add(key); console.log('[' + p.label + '] ' + m.trim().slice(0, 160)); }
    }
  }
}
