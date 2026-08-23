// SHOWCASE PATTERN CLASSIFICATION
function classifyShowcasePattern(project, portfolio) {
  const patterns = [];
  const signals = [];
  const visualStyle = (portfolio.visualStyle || '').toLowerCase();
  const layoutPattern = (portfolio.layoutPattern || '').toLowerCase();
  const designApproach = (portfolio.designApproach || '').toLowerCase();

  if (visualStyle.includes('hero') || visualStyle.includes('full-width') || layoutPattern.includes('hero')) { patterns.push('hero-first'); signals.push('large hero element detected'); }
  if (visualStyle.includes('editorial') || visualStyle.includes('typographic') || visualStyle.includes('publication') || layoutPattern.includes('editorial')) { patterns.push('editorial'); signals.push('editorial layout detected'); }
  if (layoutPattern.includes('scroll') || layoutPattern.includes('single-column') || designApproach.includes('narrative')) { patterns.push('scroll-narrative'); signals.push('scroll-based narrative structure'); }
  if (visualStyle.includes('image') || visualStyle.includes('cover') || visualStyle.includes('grid') || layoutPattern.includes('grid')) { patterns.push('image-led'); signals.push('image-driven project presentation'); }
  if (visualStyle.includes('video') || (portfolio.colorPalette && portfolio.colorPalette.description && portfolio.colorPalette.description.toLowerCase().includes('video'))) { patterns.push('video-led'); signals.push('video content detected'); }
  if (layoutPattern.includes('grid') && layoutPattern.includes('card')) { patterns.push('gallery'); signals.push('gallery-style project grid'); }
  if (designApproach.includes('process') || designApproach.includes('documentation') || designApproach.includes('catalogue')) { patterns.push('process-led'); signals.push('process documentation emphasis'); }
  if (designApproach.includes('outcome') || designApproach.includes('result') || designApproach.includes('impact')) { patterns.push('outcome-led'); signals.push('outcome-focused presentation'); }
  if (visualStyle.includes('minimal') || visualStyle.includes('clean') || visualStyle.includes('restrained') || visualStyle.includes('compact')) { patterns.push('minimal'); signals.push('minimal presentation style'); }
  if (designApproach.includes('metadata') || designApproach.includes('catalogue') || designApproach.includes('cv') || designApproach.includes('information-dense')) { patterns.push('documentation-heavy'); signals.push('documentation-heavy presentation'); }
  if (visualStyle.includes('entry') || visualStyle.includes('threshold') || visualStyle.includes('experimental') || layoutPattern.includes('splash')) { patterns.push('experimental-navigation'); signals.push('experimental navigation pattern'); }
  if (designApproach.includes('personality') || designApproach.includes('personal') || designApproach.includes('voice') || visualStyle.includes('playful')) { patterns.push('personality-led'); signals.push('personality-driven presentation'); }
  if (visualStyle.includes('art-directed') || visualStyle.includes('campaign') || visualStyle.includes('cinematic')) { patterns.push('art-direction-first'); signals.push('art-direction-first approach'); }
  if (visualStyle.includes('illustrated') || visualStyle.includes('illustration')) { patterns.push('illustrated'); signals.push('illustrated visual style'); }
  if (designApproach.includes('research') || designApproach.includes('catalogue') || designApproach.includes('cv')) { patterns.push('research-forward'); signals.push('research-forward presentation'); }

  if (patterns.length === 0) { patterns.push('standard'); signals.push('standard portfolio presentation'); }
  return { patterns, signals };
}

// PORTFOLIO DNA CALCULATOR
function calculatePortfolioDNA(portfolio) {
  const dims = { processDocumentation: 0, researchEvidence: 0, visualCommunication: 0, interactionDemonstration: 0, narrativeStructure: 0, outcomeClarity: 0, mediaUsage: 0, projectDepth: 0, navigationStructure: 0 };
  const ev = { processDocumentation: [], researchEvidence: [], visualCommunication: [], interactionDemonstration: [], narrativeStructure: [], outcomeClarity: [], mediaUsage: [], projectDepth: [], navigationStructure: [] };

  // Process Documentation
  if (portfolio.designApproach.toLowerCase().includes('process')) { dims.processDocumentation += 2; ev.processDocumentation.push('process in design approach'); }
  if (portfolio.designApproach.toLowerCase().includes('documentation')) { dims.processDocumentation += 2; ev.processDocumentation.push('documentation emphasis'); }
  if (portfolio.layoutPattern.toLowerCase().includes('catalogue') || portfolio.designApproach.toLowerCase().includes('catalogue')) { dims.processDocumentation += 1; ev.processDocumentation.push('catalogue-style organization'); }
  const procTags = portfolio.portfolioTags.filter(t => ['prototyping', 'user-testing', 'design-research', 'systems-thinking'].includes(t));
  if (procTags.length > 0) { dims.processDocumentation += procTags.length; ev.processDocumentation.push(`${procTags.length} process-related tags`); }

  // Research Evidence
  if (portfolio.designApproach.toLowerCase().includes('research')) { dims.researchEvidence += 2; ev.researchEvidence.push('research in design approach'); }
  const resTags = portfolio.portfolioTags.filter(t => ['research', 'design-research', 'user-research', 'evidence-based', 'data-driven', 'research-driven'].includes(t));
  if (resTags.length > 0) { dims.researchEvidence += resTags.length; ev.researchEvidence.push(`${resTags.length} research-related tags`); }
  const resProjects = portfolio.projects.filter(p => p.tags.some(t => ['research', 'design-research', 'user-research', 'evidence-based'].includes(t)));
  if (resProjects.length > 0) { dims.researchEvidence += Math.min(resProjects.length, 3); ev.researchEvidence.push(`${resProjects.length} projects with research focus`); }

  // Visual Communication
  if (portfolio.visualStyle.toLowerCase().includes('art-directed') || portfolio.visualStyle.toLowerCase().includes('cinematic')) { dims.visualCommunication += 3; ev.visualCommunication.push('art-directed visual style'); }
  if (portfolio.visualStyle.toLowerCase().includes('illustrated') || portfolio.visualStyle.toLowerCase().includes('illustration')) { dims.visualCommunication += 2; ev.visualCommunication.push('illustrated visual style'); }
  if (portfolio.colorPalette.dominant.length >= 4) { dims.visualCommunication += 1; ev.visualCommunication.push('rich color palette'); }
  if (portfolio.typography.heading && portfolio.typography.heading.toLowerCase().includes('custom')) { dims.visualCommunication += 1; ev.visualCommunication.push('custom typography'); }

  // Interaction Demonstration
  const intTags = portfolio.portfolioTags.filter(t => ['interaction-design', 'multimodal', 'gesture', 'voice-ui', 'haptics', 'spatial-computing', 'physical-computing'].includes(t));
  if (intTags.length > 0) { dims.interactionDemonstration += intTags.length; ev.interactionDemonstration.push(`${intTags.length} interaction-related tags`); }
  const intProjects = portfolio.projects.filter(p => p.tags.some(t => ['interaction-design', 'multimodal', 'gesture', 'voice-ui', 'iot', 'physical-computing'].includes(t)));
  if (intProjects.length > 0) { dims.interactionDemonstration += Math.min(intProjects.length, 3); ev.interactionDemonstration.push(`${intProjects.length} interaction-focused projects`); }

  // Narrative Structure
  if (portfolio.designApproach.toLowerCase().includes('narrative') || portfolio.designApproach.toLowerCase().includes('story')) { dims.narrativeStructure += 2; ev.narrativeStructure.push('narrative approach'); }
  const narTags = portfolio.portfolioTags.filter(t => ['narrative-driven', 'storytelling', 'speculative-design'].includes(t));
  if (narTags.length > 0) { dims.narrativeStructure += narTags.length; ev.narrativeStructure.push(`${narTags.length} narrative-related tags`); }
  if (portfolio.tagline && portfolio.tagline.length > 30) { dims.narrativeStructure += 1; ev.narrativeStructure.push('expressive tagline'); }

  // Outcome Clarity
  const outTags = portfolio.portfolioTags.filter(t => ['enterprise', 'publication', 'academic', 'system', 'app', 'website', 'device'].includes(t));
  if (outTags.length > 0) { dims.outcomeClarity += Math.min(outTags.length, 3); ev.outcomeClarity.push(`${outTags.length} outcome-related tags`); }
  const outProjects = portfolio.projects.filter(p => p.tags.some(t => ['enterprise', 'publication', 'academic', 'system', 'app'].includes(t)));
  if (outProjects.length > 0) { dims.outcomeClarity += Math.min(outProjects.length, 2); ev.outcomeClarity.push(`${outProjects.length} projects with clear outcomes`); }

  // Media Usage
  if (portfolio.visualStyle.toLowerCase().includes('video')) { dims.mediaUsage += 2; ev.mediaUsage.push('video content'); }
  if (portfolio.colorPalette.description.toLowerCase().includes('varied') || portfolio.colorPalette.description.toLowerCase().includes('rich')) { dims.mediaUsage += 1; ev.mediaUsage.push('varied visual media'); }
  if (portfolio.projects.length >= 10) { dims.mediaUsage += 1; ev.mediaUsage.push('extensive project coverage'); }

  // Project Depth
  if (portfolio.projects.length >= 10) { dims.projectDepth += 3; ev.projectDepth.push(`${portfolio.projects.length} projects (extensive)`); }
  else if (portfolio.projects.length >= 7) { dims.projectDepth += 2; ev.projectDepth.push(`${portfolio.projects.length} projects (substantial)`); }
  else { dims.projectDepth += 1; ev.projectDepth.push(`${portfolio.projects.length} projects (focused)`); }
  const multiDisc = portfolio.projects.filter(p => p.tags.length >= 4);
  if (multiDisc.length > 0) { dims.projectDepth += Math.min(multiDisc.length, 2); ev.projectDepth.push(`${multiDisc.length} multi-disciplinary projects`); }

  // Navigation Structure
  if (portfolio.layoutPattern.toLowerCase().includes('navigation') || portfolio.layoutPattern.toLowerCase().includes('section')) { dims.navigationStructure += 1; ev.navigationStructure.push('structured navigation'); }
  if (portfolio.designApproach.toLowerCase().includes('separate') || portfolio.designApproach.toLowerCase().includes('section')) { dims.navigationStructure += 1; ev.navigationStructure.push('sectioned organization'); }
  if (portfolio.portfolioTags.length >= 10) { dims.navigationStructure += 1; ev.navigationStructure.push('comprehensive tag taxonomy'); }

  // Normalize to 0-10
  const maxScores = { processDocumentation: 8, researchEvidence: 8, visualCommunication: 7, interactionDemonstration: 8, narrativeStructure: 6, outcomeClarity: 5, mediaUsage: 4, projectDepth: 5, navigationStructure: 3 };
  const normalized = {};
  for (const [dim, score] of Object.entries(dims)) { normalized[dim] = Math.min(Math.round((score / maxScores[dim]) * 10), 10); }
  return { dimensions: normalized, evidence: ev };
}

module.exports = { classifyShowcasePattern, calculatePortfolioDNA };
