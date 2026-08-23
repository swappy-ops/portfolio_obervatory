const fs = require('fs');
const path = require('path');
const { detectTeardownLayers } = require('./analysis-rules.cjs');
const { classifyShowcasePattern, calculatePortfolioDNA } = require('./patterns-dna.cjs');

const sourceData = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'portoole-data.json'), 'utf8'));
const tagTaxonomy = sourceData.tagTaxonomy;

const normalizedProjects = [];
const normalizedPortfolios = [];
let projectId = 1;

for (const portfolio of sourceData.portfolios) {
  const dna = calculatePortfolioDNA(portfolio);
  const portfolioPatterns = classifyShowcasePattern(null, portfolio);

  const normalizedPortfolio = {
    id: portfolio.id,
    name: portfolio.name,
    url: portfolio.url,
    roleStatement: portfolio.roleStatement,
    tagline: portfolio.tagline,
    visualStyle: portfolio.visualStyle,
    colorPalette: portfolio.colorPalette,
    typography: portfolio.typography,
    layoutPattern: portfolio.layoutPattern,
    designApproach: portfolio.designApproach,
    portfolioTags: portfolio.portfolioTags,
    showcasePatterns: portfolioPatterns.patterns,
    patternSignals: portfolioPatterns.signals,
    dna: dna.dimensions,
    dnaEvidence: dna.evidence,
    projectCount: portfolio.projects.length,
    projectIds: []
  };

  for (const project of portfolio.projects) {
    const projId = `proj-${projectId}`;
    projectId++;
    const teardown = detectTeardownLayers(project, portfolio);
    const projectPatterns = classifyShowcasePattern(project, portfolio);
    // Explicit fields from the raw dataset take precedence; fall back to
    // extracting from the title, then the description.
    const yearMatch = (project.title.match(/(19|20)\d{2}/) || project.description?.match(/(19|20)\d{2}/)) || null;
    const year = project.year || (yearMatch ? parseInt(yearMatch[0]) : null);
    const durationMatch = (project.title.match(/(\d+)\s*week/) || project.description?.match(/(\d+)\s*week/)) || null;
    const duration = project.duration
      || (durationMatch ? `${durationMatch[1]} weeks` : null)
      || (project.description?.match(/(\d+)-month/) ? `${project.description.match(/(\d+)-month/)[1]} months` : null);

    const normalizedProject = {
      id: projId,
      title: project.title,
      description: project.description,
      designer: portfolio.name,
      designerId: portfolio.id,
      portfolioUrl: portfolio.url,
      sourcePortfolio: portfolio.name,
      shows: project.shows,
      disciplines: project.disciplines || [],
      tags: project.tags,
      year,
      duration,
      teardown,
      showcasePatterns: projectPatterns.patterns,
      patternSignals: projectPatterns.signals,
      mediaEvidence: {
        hasVideo: portfolio.visualStyle.toLowerCase().includes('video') || project.tags.includes('installation'),
        hasPrototype: project.tags.includes('prototype') || project.tags.includes('device') || project.tags.includes('app'),
        hasInteractive: project.tags.includes('iot') || project.tags.includes('physical-computing') || project.tags.includes('installation'),
        hasDataViz: project.tags.includes('data-visualization') || project.tags.includes('infographic'),
        hasPhysical: project.tags.includes('device') || project.tags.includes('mechatronics') || project.tags.includes('physical-computing') || project.tags.includes('digital-fabrication'),
        hasDigital: project.tags.includes('app') || project.tags.includes('web') || project.tags.includes('website') || project.tags.includes('system')
      },
      presentationCharacteristics: {
        hasMetadata: !!duration || !!year,
        hasDisciplineTags: (project.disciplines || []).length > 0,
        hasDescription: !!project.description && project.description.length > 20,
        hasShowsStatement: !!project.shows,
        tagCount: project.tags.length,
        disciplineCount: (project.disciplines || []).length
      },
      relatedProjectIds: [],
      screenshotPath: `../screenshots/${portfolio.id}-home-desktop.png`
    };

    normalizedProjects.push(normalizedProject);
    normalizedPortfolio.projectIds.push(projId);
  }
  normalizedPortfolios.push(normalizedPortfolio);
}

// Cross-references
for (let i = 0; i < normalizedProjects.length; i++) {
  const proj = normalizedProjects[i];
  proj.relatedProjectIds = normalizedProjects.filter((other, j) => i !== j && other.tags.some(t => proj.tags.includes(t))).slice(0, 5).map(p => p.id);
}

// Build indices
const domainIndex = {};
const technologyIndex = {};
const mediumIndex = {};
const disciplineIndex = {};
const patternIndex = {};
const designerIndex = {};
const yearIndex = {};

const domainTags = ['healthcare', 'automotive', 'enterprise', 'fintech', 'education', 'culture', 'sustainability', 'social-impact', 'elderly-care', 'neurodivergence', 'rural', 'public-service', 'retail', 'entertainment', 'hospitality', 'fashion', 'aviation'];
const techTags = ['ai', 'ar', 'vr', 'xr', 'mixed-reality', 'iot', 'multimodal', 'voice-ui', 'gesture', 'haptics', 'spatial-computing', 'mobile', 'web', 'physical-computing', 'mechatronics', 'digital-fabrication'];
const mediumTags = ['app', 'website', 'device', 'installation', 'exhibition', 'prototype', 'system', 'experience', 'infographic', 'packaging'];

for (const proj of normalizedProjects) {
  const domains = proj.tags.filter(t => domainTags.includes(t));
  for (const d of domains) { if (!domainIndex[d]) domainIndex[d] = []; domainIndex[d].push(proj.id); }

  const techs = proj.tags.filter(t => techTags.includes(t));
  for (const t of techs) { if (!technologyIndex[t]) technologyIndex[t] = []; technologyIndex[t].push(proj.id); }

  const meds = proj.tags.filter(t => mediumTags.includes(t));
  for (const m of meds) { if (!mediumIndex[m]) mediumIndex[m] = []; mediumIndex[m].push(proj.id); }

  for (const disc of proj.tags) { if (!disciplineIndex[disc]) disciplineIndex[disc] = []; disciplineIndex[disc].push(proj.id); }
  for (const pattern of proj.showcasePatterns) { if (!patternIndex[pattern]) patternIndex[pattern] = []; patternIndex[pattern].push(proj.id); }
  if (!designerIndex[proj.designerId]) designerIndex[proj.designerId] = [];
  designerIndex[proj.designerId].push(proj.id);
  if (proj.year) { if (!yearIndex[proj.year]) yearIndex[proj.year] = []; yearIndex[proj.year].push(proj.id); }
}

// Curated questions
const questions = [
  { id: 'q1', question: 'How do designers show process?', description: 'Projects that document their design process, methodology, and iteration', matchingTags: ['prototyping', 'user-testing', 'design-research', 'systems-thinking', 'participatory-design', 'process-led'], matchingPatterns: ['process-led', 'documentation-heavy', 'scroll-narrative'] },
  { id: 'q2', question: 'How do designers introduce complex technologies?', description: 'Projects involving AI, AR, VR, IoT, and other emerging technologies', matchingTags: ['ai', 'ar', 'vr', 'xr', 'mixed-reality', 'iot', 'multimodal'], matchingPatterns: ['hero-first', 'image-led', 'video-led'] },
  { id: 'q3', question: 'How is research communicated?', description: 'Projects with strong research foundations and evidence-based approaches', matchingTags: ['research', 'design-research', 'user-research', 'evidence-based', 'data-driven', 'research-driven'], matchingPatterns: ['documentation-heavy', 'editorial', 'process-led'] },
  { id: 'q4', question: 'How are physical interactions demonstrated?', description: 'Projects involving physical computing, mechatronics, IoT, and tangible interfaces', matchingTags: ['iot', 'physical-computing', 'mechatronics', 'device', 'digital-fabrication', 'gesture', 'haptics'], matchingPatterns: ['image-led', 'video-led', 'experimental-navigation'] },
  { id: 'q5', question: 'How are outcomes presented?', description: 'Projects with clear deliverables, impact, and results', matchingTags: ['enterprise', 'publication', 'academic', 'system', 'app', 'website'], matchingPatterns: ['outcome-led', 'editorial', 'minimal'] },
  { id: 'q6', question: 'What makes a project immediately understandable?', description: 'Projects with strong hooks, clear problem statements, and accessible presentation', matchingTags: ['user-centered', 'inclusive', 'education', 'public-service'], matchingPatterns: ['hero-first', 'personality-led', 'illustrated'] },
  { id: 'q7', question: 'How do designers present accessibility and inclusion?', description: 'Projects focused on accessibility, neurodivergence, elderly care, and inclusive design', matchingTags: ['accessibility', 'neurodivergence', 'elderly-care', 'inclusive', 'healthcare'], matchingPatterns: ['editorial', 'documentation-heavy', 'scroll-narrative'] },
  { id: 'q8', question: 'How is cultural heritage preserved through design?', description: 'Projects involving culture, heritage, traditional arts, and Indian cultural contexts', matchingTags: ['culture', 'narrative-driven', 'storytelling', 'sound-design', 'installation'], matchingPatterns: ['art-direction-first', 'scroll-narrative', 'video-led'] },
  { id: 'q9', question: 'How do designers show systems thinking?', description: 'Projects that address systemic problems, platforms, and complex ecosystems', matchingTags: ['systems-thinking', 'service-design', 'system', 'enterprise', 'platform'], matchingPatterns: ['documentation-heavy', 'process-led', 'editorial'] },
  { id: 'q10', question: 'What makes visual storytelling effective?', description: 'Projects with strong visual narratives, art direction, and emotional resonance', matchingTags: ['narrative-driven', 'storytelling', 'speculative-design', 'emotion-driven'], matchingPatterns: ['art-direction-first', 'video-led', 'scroll-narrative', 'illustrated'] }
];

// Build the final output
const output = {
  meta: {
    name: 'Portfolio Observatory',
    description: 'A design-research system for studying how interaction designers present their work',
    capturedAt: '2026-08-23',
    totalPortfolios: normalizedPortfolios.length,
    totalProjects: normalizedProjects.length,
    tagTaxonomy
  },
  portfolios: normalizedPortfolios,
  projects: normalizedProjects,
  indices: {
    domains: domainIndex,
    technologies: technologyIndex,
    mediums: mediumIndex,
    disciplines: disciplineIndex,
    patterns: patternIndex,
    designers: designerIndex,
    years: yearIndex
  },
  questions
};

fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'observatory-data.json'), JSON.stringify(output, null, 2));
console.log(`Generated observatory-data.json: ${normalizedPortfolios.length} portfolios, ${normalizedProjects.length} projects`);

// Also generate a summary
const summary = {
  totalProjects: normalizedProjects.length,
  totalPortfolios: normalizedPortfolios.length,
  domains: Object.keys(domainIndex).length,
  technologies: Object.keys(technologyIndex).length,
  mediums: Object.keys(mediumIndex).length,
  disciplines: Object.keys(disciplineIndex).length,
  patterns: Object.keys(patternIndex).length,
  projectsWithYear: normalizedProjects.filter(p => p.year).length,
  projectsWithDuration: normalizedProjects.filter(p => p.duration).length,
  avgTagsPerProject: (normalizedProjects.reduce((sum, p) => sum + p.tags.length, 0) / normalizedProjects.length).toFixed(1),
  teardownStats: (() => {
    const stats = {};
    for (const layer of Object.keys(normalizedProjects[0].teardown)) {
      const detected = normalizedProjects.filter(p => p.teardown[layer].confidence === 'detected').length;
      const probable = normalizedProjects.filter(p => p.teardown[layer].confidence === 'probable').length;
      const unknown = normalizedProjects.filter(p => p.teardown[layer].confidence === 'unknown').length;
      stats[layer] = { detected, probable, unknown };
    }
    return stats;
  })()
};

fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'summary.json'), JSON.stringify(summary, null, 2));
console.log('Generated summary.json');
console.log(JSON.stringify(summary, null, 2));
