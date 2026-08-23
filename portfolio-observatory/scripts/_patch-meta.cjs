const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', '..', 'portoole-data.json');
const raw = JSON.parse(fs.readFileSync(file, 'utf8'));

// Metadata recovered from capture.json (crawl of 2026-08-22/23).
// Sources: index-card labels on pranjalm home, deeptamdas home,
// and "You may also like" sections; Devyani ServiceNow card description.
const patch = {
  deeptamdas: {
    'Graduation Project at Walmart': { duration: '24 weeks' },
    'The Afterlife of Your Identity': { duration: '10 weeks' },
    'On-the-Go Multimodal Interactions': { duration: '2 weeks' },
    'Murmured: When the Starlings Sing': { duration: '2 weeks', year: 2025 },
    'Malgudi Days': { duration: '4 weeks', year: 2024 },
    'The Room of Remembrance': { duration: '8 weeks' },
    'The Time-Keeper': { duration: '4 weeks', year: 2025 },
    'Metro Occupancy Optimization': { duration: '2 weeks' },
    'Skillit': { duration: '3 weeks' },
    'The Toy Story': { duration: '2 weeks', year: 2024 },
    'Bindi': { duration: '2 weeks' },
    "Hand-E: Parkinson's Assistance": { duration: '3 weeks' },
    'Bharatnatyam Soundscapes': { duration: '3 weeks', year: 2024 },
    'After Death': { duration: '1 week', year: 2024 },
    'Bambootle': { duration: '1 week', year: 2024 }
  },
  pranjalm: {
    'Graduation Project at ABB': { year: 2025, duration: '6 months' },
    'Startezz - Design Project 1': { year: 2024 },
    'Redesigning Multi-Modalities of Samsung Camera app': { year: 2025 },
    'Design Research': { year: 2024 },
    'Bharatnatyam - Multimodal Interaction': { year: 2024 },
    "Parkinson's Assistive Design: Hand-e": { year: 2023 },
    'Protecto - Data meter': { year: 2024 }
  },
  prathyusha: {
    'Exploring Data Visualizations': { year: 2023 },
    'Personal digital data consumption monitor - Data Metre': { year: 2023 },
    'Optimizing last-mile logistics with AR': { year: 2023 }
  },
  sarikak: {
    'NCM: Elevating User Experience with AI': { year: 2024 },
    'Predis.ai: Expanding Small Businesses with AI': { year: 2023 },
    'Aavartan: Digital Literacy for India': { year: 2024 },
    'SoNav: Build Deeper Connections with AR': { year: 2024 }
  },
  devyanism: {
    'Graduation Project @ ServiceNow': { duration: '28 weeks' }
  }
};

let applied = 0;
let missed = [];
for (const [pid, projects] of Object.entries(patch)) {
  const pf = raw.portfolios.find(p => p.id === pid);
  if (!pf) { missed.push(pid + ' (portfolio)'); continue; }
  for (const [title, meta] of Object.entries(projects)) {
    const proj = (pf.projects || []).find(p => p.title === title);
    if (!proj) { missed.push(pid + ' :: ' + title); continue; }
    Object.assign(proj, meta);
    applied++;
  }
}

fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n', 'utf8');
console.log('applied:', applied);
console.log('missed:', JSON.stringify(missed));

// report totals
let y = 0, d = 0, tot = 0;
for (const pf of raw.portfolios) for (const p of (pf.projects || [])) { tot++; if (p.year) y++; if (p.duration) d++; }
console.log('totals: ' + tot + ' projects, ' + y + ' with year, ' + d + ' with duration');

