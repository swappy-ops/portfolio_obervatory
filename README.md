# NID Portfolio Study

A Playwright-driven capture pipeline and comparative analysis of eight shortlisted
NID interaction-design portfolios, plus **Portfolio Observatory** — a React data
visualization app built on top of the captured dataset.

This repo is Phase 1 of a two-part effort:

1. **NID Portfolio Study** (this repo) — capture real student portfolios, analyze
   patterns, and present findings through an explorable observatory app.
2. **Amity WorkGraph** (`amity-workgraph/`) — the follow-on product: a structured
   student talent database and opportunity graph for placements, internships,
   exhibitions, guest lectures, and more.

## Repository layout

| Path | Purpose |
|---|---|
| `ANALYSIS.md` | Student-facing analysis: observations, teaching brief, caveats |
| `collect.js` | Playwright collector (desktop + mobile capture of all seeded sites) |
| `capture.json` | Raw structured capture output from the latest run |
| `portoole-data.json` | Curated raw dataset consumed by the Observatory generator |
| `screenshots/` | Desktop (1440x1000) and mobile (390x844) screenshots per route |
| `portfolio-observatory/` | React 19 + Vite + D3 exploration app |
| `amity-workgraph/` | Product plan for the next-phase talent-graph platform |

## Capture pipeline

```text
collect.js (Playwright Chromium, headless)
    └─> capture.json          raw per-route metadata, text, links, media signal
        └─> portoole-data.json curated dataset
            └─> scripts/generate-data.cjs
                └─> portfolio-observatory/src/data/*.json (generated)
```

Capture method: DOM-content load, network-idle wait, auto-scroll for lazy
content, up to four internal follow-up links per site. Recorded fields include
final URL, HTTP status, headings, visible text, internal/external links, image
dimensions/alt text, video/canvas/iframe counts, and loaded fonts.

## Running

Study collector (repo root):

```powershell
npm install
npm run collect
```

Observatory app (`portfolio-observatory/`):

```powershell
npm install
npm run dev      # Vite dev server on port 3000
npm run lint     # oxlint
npm run build    # tsc -b && vite build (also the typecheck)
```

App sections: Overview, Explore, Project detail, Patterns, DNA, Atlas, Compare,
Teardown, Timeline, Collections, Questions, and Domains / Technologies / Mediums.

Regenerate the app's datasets after editing the raw dataset:

```powershell
cd portfolio-observatory
node scripts/generate-data.cjs
```

## Scope and ethics

The captured sites are third-party work. Use captures for critique, teaching,
and internal reference only — do not redistribute project assets as original
work. The analysis observes what loaded in one browser session; it is not an
accessibility/performance audit or a judgement of the designers' ability.
