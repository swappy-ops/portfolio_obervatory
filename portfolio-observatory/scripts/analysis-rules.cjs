const fs = require('fs');
const path = require('path');

const sourceData = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'portoole-data.json'), 'utf8'));
const tagTaxonomy = sourceData.tagTaxonomy;

function findTagById(id) {
  for (const cat of Object.values(tagTaxonomy)) {
    const found = cat.find(t => t.id === id);
    if (found) return { ...found, category: Object.keys(tagTaxonomy).find(k => tagTaxonomy[k] === cat) };
  }
  return null;
}

// TEARDOWN RULES
const teardownRules = {
  hook: { keywords: ['hero', 'intro', 'overview', 'teaser', 'showcase', 'featured', 'highlight'], headingPatterns: [/^(designing|reimagining|transforming|creating|building|introducing)/i], description: 'Strong visual or narrative opening' },
  context: { keywords: ['background', 'about the project', 'project overview', 'introduction', 'setting', 'landscape', 'industry', 'ecosystem'], headingPatterns: [/about the project/i, /project overview/i, /context/i, /background/i], description: 'Situates the project within a broader context' },
  problem: { keywords: ['problem', 'challenge', 'pain point', 'issue', 'gap', 'opportunity', 'need', 'friction'], headingPatterns: [/the problem/i, /the challenge/i, /pain points/i, /the issue/i, /the gap/i], description: 'Clearly articulates the problem being solved' },
  research: { keywords: ['research', 'study', 'investigation', 'exploration', 'analysis', 'survey', 'interview', 'observation', 'audit', 'benchmark'], headingPatterns: [/research/i, /study/i, /investigation/i, /user research/i, /market research/i, /analysis/i, /findings/i], description: 'Evidence of systematic investigation' },
  insight: { keywords: ['insight', 'finding', 'discovery', 'realization', 'understanding', 'key learning', 'breakthrough'], headingPatterns: [/insight/i, /key finding/i, /what we learned/i, /discovery/i], description: 'A meaningful understanding derived from research' },
  concept: { keywords: ['concept', 'idea', 'solution', 'approach', 'direction', 'proposal', 'vision', 'hypothesis'], headingPatterns: [/the concept/i, /our solution/i, /the idea/i, /approach/i, /design direction/i], description: 'The proposed solution or design direction' },
  process: { keywords: ['process', 'methodology', 'how', 'steps', 'journey', 'iteration', 'workflow', 'design process'], headingPatterns: [/process/i, /methodology/i, /how we/i, /our process/i, /design process/i, /steps/i, /iteration/i], description: 'Documentation of the design process' },
  prototype: { keywords: ['prototype', 'mockup', 'wireframe', 'demo', 'test', 'experiment', 'build', 'implementation', 'development'], headingPatterns: [/prototype/i, /mockup/i, /wireframe/i, /demo/i, /building/i, /implementation/i], description: 'Evidence of prototyping, testing, or building' },
  outcome: { keywords: ['outcome', 'result', 'impact', 'delivery', 'final', 'launch', 'showcase', 'ces', 'presented', 'published', 'delivered'], headingPatterns: [/outcome/i, /result/i, /impact/i, /the final/i, /delivery/i, /launch/i, /showcased/i, /presented/i], description: 'The final result, impact, or delivery' },
  reflection: { keywords: ['reflection', 'learning', 'takeaway', 'next steps', 'future', 'improvement', 'lesson', 'retrospective', 'key learnings'], headingPatterns: [/reflection/i, /key learnings/i, /what i learned/i, /takeaways/i, /next steps/i, /future/i, /lessons/i], description: 'Reflection on the project and learnings' }
};

function detectTeardownLayers(project, portfolio) {
  const layers = {};
  const searchText = [project.title, project.description, project.shows, (project.disciplines || []).join(' '), portfolio.designApproach || '', portfolio.visualStyle || ''].join(' ').toLowerCase();

  for (const [layer, rules] of Object.entries(teardownRules)) {
    let score = 0;
    let signals = [];
    for (const keyword of rules.keywords) {
      if (searchText.includes(keyword.toLowerCase())) { score += 1; signals.push(`keyword: "${keyword}"`); }
    }
    for (const pattern of rules.headingPatterns) {
      if (pattern.test(searchText)) { score += 2; signals.push(`heading: ${pattern.source}`); }
    }
    const relevantTags = {
      research: ['research', 'design-research', 'user-research', 'evidence-based', 'data-driven'],
      process: ['prototyping', 'user-testing', 'systems-thinking', 'participatory-design', 'co-design'],
      prototype: ['prototype', 'device', 'installation', 'app', 'website'],
      outcome: ['enterprise', 'publication', 'academic', 'system'],
      insight: ['research-driven', 'user-centered', 'evidence-based']
    };
    if (relevantTags[layer]) {
      for (const tag of relevantTags[layer]) {
        if (project.tags.includes(tag) || portfolio.portfolioTags.includes(tag)) { score += 1; signals.push(`tag: "${tag}"`); }
      }
    }
    let confidence = 'unknown';
    if (score >= 3) confidence = 'detected';
    else if (score >= 1) confidence = 'probable';
    layers[layer] = { present: confidence !== 'unknown', confidence, score, signals: signals.slice(0, 5), description: rules.description };
  }
  return layers;
}

module.exports = { findTagById, detectTeardownLayers, teardownRules };
