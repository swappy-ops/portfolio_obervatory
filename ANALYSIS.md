# NID Portfolio Study

Comparative reading of eight shortlisted interaction/design portfolios. This is a teaching reference for understanding the current visual and professional language around NID-style interaction design portfolios. It is not a ranking and it is not a claim about the entire design industry.

## Executive Read

The strongest shared signal is not a particular colour palette or animation style. It is the combination of **point of view, legible project framing, and evidence of making**.

These portfolios present the designer as someone who can move between:

- human and organisational problems
- research and synthesis
- screen interfaces and physical or spatial interactions
- emerging technology and everyday behaviour
- visual storytelling and implementation detail

The current reference point is therefore broader than “make a nice UI.” The student is expected to show what they notice, how they frame a problem, what role they played, what they made, and what changed because of the work.

## Capture Method

- Capture date: 23 August 2026 local time. Raw capture timestamp is stored in `capture.json` as UTC.
- Tool: Playwright Chromium, headless.
- Seed URLs: all eight URLs supplied for this study.
- Viewports: 1440 x 1000 desktop and 390 x 844 mobile.
- Page settling: DOM content load, a short network-idle wait, automatic page scroll to trigger lazy-loaded content, then inspection.
- Internal follow-up: up to four internal links whose visible text or URL suggested work, project, case study, archive, or selected work.
- Recorded: final URL, HTTP status, page title, description, page dimensions, headings, visible text, internal/external links, image dimensions and alt text, video/canvas/iframe counts, loaded fonts, and screenshots.
- Output: `capture.json`, `collect.js`, `package.json`, `package-lock.json`, and `screenshots/`.

The capture is an observation of what loaded in one browser session. It is not a full accessibility audit, performance audit, content scrape of every project, or judgement of the designers' actual professional ability.

## Portfolio Inventory

| Portfolio | Observed entry / work structure | Desktop page height | Images | Media signal | Strongest visible positioning |
|---|---|---:|---:|---|---|
| [Lakshmi Prathyusha](https://prathyusha.in/) | Portfolio landing page plus separate passion-project and project collections | 4,174 px | 26 | Hero video | UX at Adobe; interaction design, storytelling, AI, AR, XR, data |
| [Deeptam Das](https://deeptamdas.com/) | Design / Research / Architecture navigation and a large indexed catalogue | 6,397 px | 33 | Hero video | Interaction, service, system, immersive, tangible, and data work |
| [Pallavi Saratkar](https://www.pallaviatwork.com/) | Splash screen followed by a themed project index | 5,663 px after entry | 43 | 2 iframes on observed work page | Interaction designer; automotive UX, multimodality, AI, research |
| [Pranjal Mandal](https://pranjalm.myportfolio.com/) | Work / Resume / About with a compact seven-project index | 3,816 px | 9 | Mostly static image-led presentation | UX designer; ABB, product, interaction, UI/UX |
| [Sarika Kandasamy](https://sarikak.com/work) | Direct work index with eight projects and a compact About route | 3,840 px | 8 | Static image-led presentation | Curious interaction designer; AI, AR, VR, autonomous vehicles |
| [Devyani](https://devyanism.framer.website/) | Featured Projects separated from Research and Exploration | 8,109 px | 54 | One iframe | Thoughtful interaction; AI products, service design, inclusive design, XR |
| [Mandrita Bhattacharyya](https://mandritadesigns.in/work) | Projects, Play, About, My Journey, Resume | 3,782 px | 10 | Static image-led presentation | Interaction designer; service, product, multimodal, exhibit, physical computing |
| [Sunayana](https://sunayanadwork.framer.website/) | Framer entry screen; actual work content observed at `/main-page` | 4,875 px on work route | 43 | Hero video and iframe | Broad designer identity; interaction, service, research, industrial design |

The image count is a technical DOM count, not a quality score. Many images are thumbnails, logos, decorative assets, or parts of long case studies.

## What Is Happening Around Them

### 1. A portfolio is an authored interface

The landing page is not a neutral container. It establishes a visual and verbal thesis before the recruiter sees a project.

- Prathyusha uses a dark, art-directed, two-column editorial grid and a restrained “Alchemy” identity.
- Deeptam uses black space, oversized display type, and project cards annotated with duration and disciplines.
- Pallavi uses a bright illustrated landscape and a playful, tactile cream/yellow/green system.
- Pranjal uses a black frame, a large personal introduction card, and strong client/career proof.
- Sarika uses a blue gradient, large name-led hero, and a compact professional statement.
- Devyani uses a scrapbook-like collage, serif emphasis, and a warm off-white field.
- Mandrita uses a restrained editorial layout with a clear typographic voice and award/client proof.
- Sunayana turns the entry itself into an illustrated, high-contrast visual world.

The lesson is not to imitate these skins. The lesson is to make deliberate choices so the site feels like one person made it.

### 2. The project index is a positioning device

Cards do more than display images. They answer “what kind of designer is this?” at a glance.

Common card ingredients include:

- a specific project title rather than “Project 01”
- a domain or client: Walmart, ABB, Nutanix, IBM, SAP, ServiceNow, Google, IKEA, Mercedes-Benz, or Meta
- a method or medium: service design, design research, multimodality, AI, AR, VR, data visualisation, physical computing
- duration or year, especially in Deeptam, Pranjal, and the work indexes
- a one-line problem or premise, especially in Devyani and the case-study entries
- an image that is art-directed as a cover, not merely a screenshot dump

This turns the index into a fast scan for role fit. A hiring viewer can identify experience with enterprise systems, emerging technology, public/cultural problems, accessibility, physical products, or visual communication before opening a case study.

### 3. Breadth is valuable when it has a spine

This sample is unusually broad, but not random. Repeated themes give the breadth coherence:

- AI and AI-native products: co-creation, enterprise intelligence, generative tools, customer support, AI-assisted business products
- multimodal interaction: voice, gesture, haptics, spatial interaction, heads-up interfaces, automotive and mobile contexts
- immersive and spatial work: AR, VR, mixed reality, exhibits, theatre, architecture, and dynamic environments
- inclusion and care: accessibility, autism, Parkinson's, neurodivergence, elderly users, semi-literate populations, maternity healthcare
- data and systems: data meters, analytics, occupancy, dashboards, visualisation, and information design
- culture and place: Bharatnatyam, Yakshagana, handicrafts, rural healthcare, biological parks, digital literacy, and Indian cultural contexts
- physical making: mechatronics, IoT, tangible interfaces, packaging, product concepts, and digital fabrication

For a student, “I can do everything” is weak positioning. “I investigate human experiences through multimodal and inclusive systems” is a usable spine. The work can still be varied underneath it.

### 4. Case studies are long-form arguments

The best deep pages in the capture are not just enlarged project images:

- Prathyusha's autonomous-vehicle page visibly includes project context, team, role, methods, process, non-disclosure, and key learnings.
- Deeptam's Walmart page moves from a contextual hero into exploration, research significance, challenge, opportunity, and synthesis.
- The sampled long pages from Deeptam, Pranjal, and Mandrita are image-heavy, suggesting a presentation style closer to a carefully designed project book than a short product teardown.

Students should read a case study as an argument: **context -> question -> evidence -> decisions -> artefact -> reflection**. Beautiful final screens without this chain are much less convincing.

### 5. Personal voice is now part of professional credibility

The sites make room for non-client work, hobbies, and self-description:

- Prathyusha separates projects, passion projects, photography, and About.
- Deeptam separates Design, Research, and Architecture.
- Mandrita has a separate Play area.
- Pallavi explicitly frames the work as a look “inside my brain.”
- Devyani distinguishes Featured Projects from Research and Exploration.
- Sunayana uses a playful expedition metaphor and a VR Tour route.

This is useful when the personal material reinforces the practice. It shows curiosity, taste, and self-initiation. It becomes noise when it obscures the strongest professional work or makes navigation unclear.

### 6. Proof is explicit, not implied

Several portfolios surface credibility near the top rather than hiding it in a resume:

- employers and collaborators: Adobe, Walmart, ABB, Nutanix, IBM, SAP, ServiceNow, Meta, Google, IKEA, Mercedes-Benz
- institutional context: NID and other research or industry partners
- awards and recognition: visible in the hero or project imagery on Mandrita, Pallavi, and Sunayana
- project duration: 1, 2, 3, 4, 8, 10, 24, and 28-week framing appears in the indexed work
- publication and research signals: visible in several research-oriented projects

Students should not manufacture prestige. They should make real proof legible: role, team, duration, constraints, collaborators, deliverables, outcome, and what they learned.

## Site-by-Site Reading Notes

### Lakshmi Prathyusha: art direction plus industry breadth

The visual system is dark, cinematic, and image-forward. A video hero leads into a tight two-column grid. Project covers are individually art-directed, with category labels such as AI, healthcare, accessibility, AR, and mobility. The title line “UX @Adobe | M.Des. in Interaction Design, NID” is efficient positioning.

The important teaching move is the separation between a portfolio of passion projects and a second collection of projects close to the heart. The work ranges from enterprise and mobility to accessibility, data, AI, and cultural/social experiences without losing the interaction-design centre.

Study this for: visual consistency across many domains, project titling, and how a role statement can be short but specific.

Do not copy: the dark cinematic surface without building an equally clear content hierarchy and case-study story.

### Deeptam Das: catalogue discipline and process credibility

This is the clearest example of an index behaving like a curriculum vitae for practice. The home page exposes 15 named projects in the captured text, and cards include duration plus a discipline stack. The categories Design, Research, and Architecture give the breadth a navigational structure.

The project range is notably experimental: AI, service design, multimodality, IoT, data visualisation, VR, tangible interfaces, mechatronics, accessibility, and soundscape design. The long Walmart case study shows how an enterprise project can be made legible through context, exploration, challenge, significance, opportunity, and fundamentals.

Study this for: metadata, project duration, category architecture, and translating research-heavy work into a readable page.

Do not copy: a large catalogue without making the first three projects sharply relevant to the role being sought.

### Pallavi Saratkar: distinctive personal world

The entry screen is a deliberate threshold. Once inside, a cream background, illustrated landscape, yellow/green palette, logos, and small project cards make the page feel playful and recognisable. The copy is unusually personal while the project labels remain professional: automotive UX, neuroergonomics, multimodality, AI, UI redesign, research, and physical/visual experiments.

Study this for: using illustration and tone to create identity, and balancing personality with readable project summaries.

Do not copy: an extra click before the work is visible unless the entry screen is fast, meaningful, accessible, and clearly skippable.

### Pranjal Mandal: compact and recruiter-readable

The home page leads with a portrait, a direct description, location, and “previously worked at ABB” proof. The project grid is smaller than several other examples: seven projects with clear years and discipline tags. The black frame and white introduction card keep the work legible while the covers provide variety.

Study this for: a focused selection, explicit career proof, and a portfolio that can be understood quickly.

Do not copy: the visual polish of client-style covers without explaining the designer's own role and contribution inside each project.

### Sarika Kandasamy: concise positioning and coherent cards

The blue gradient hero gives the site an immediate colour identity. The introduction combines prior background, current design identity, and collaboration intent. Nutanix, NID, and Capgemini are surfaced as credibility markers. The eight project covers are consistent two-column units with domain tags such as cloud infrastructure, artificial intelligence, AR glasses, VR, and autonomous vehicles.

Study this for: a short hero statement, consistent cover templates, and project selection around a coherent interaction/technology practice.

Do not copy: technology tags as substitutes for explaining the human problem or design decision.

### Devyani: strong separation between featured and exploratory work

The warm off-white page uses collage-like personal imagery, italic serif headlines, and a small readable card system. A clear “Featured Projects” section is followed by “Research and Exploration,” which prevents experimental work from competing with the strongest case studies.

The cards are especially useful teaching references because they contain title, problem statement, project context, and tags. The subjects include AI product work, post-adoption service design, waterlogging, authentication, hostel systems, tax education, IoT, accessibility research, AR theatre, elderly care, and craft preservation.

Study this for: writing a one-sentence premise, separating work by strength/type, and making research visible without making the site feel academic only.

Do not copy: the collage language if it reduces contrast, legibility, or the speed of scanning.

### Mandrita Bhattacharyya: awards, clients, play, and systems thinking

The work index combines a strong editorial introduction with visible client and award proof. The project covers feel like campaign or publication covers, while the subtitles clarify service design, research, experience, product, multimodal, exhibit, and physical-computing methods. A separate Play section gives room for workshops, illustration, and other exploratory work.

Study this for: creating a portfolio that communicates both professional range and a life of making, plus using project cover design as a system rather than a set of unrelated thumbnails.

Do not copy: spelling and taxonomy inconsistencies visible in some labels. Small errors become more noticeable when the rest of the portfolio looks highly finished.

### Sunayana: visual threshold and achievement-led framing

The supplied root URL is an entry screen with a black centre, illustrated side panels, bold colour blocks, and an “Enter the Expanse!” action. The actual work route observed by the collector is `/main-page`, where the page opens with “Chasing Ideas / Experiences Every Day,” then moves through achievement markers and a project index.

Study this for: building a memorable visual universe, using achievements as evidence, and making exploratory work feel intentional.

Do not copy: hiding the actual work behind a route or interaction that may fail in a crawler, on a slow connection, or for a user who does not understand the metaphor.

## What Students Should Know Now

### The minimum professional content

- A one-line role statement that says what you design and for whom or in what context.
- A selected work index with 5-8 strong projects, not every assignment.
- At least one deep case study with research, decisions, artefacts, and reflection.
- Clear role, team, timeline, constraints, tools, and contribution for collaborative work.
- A mix that demonstrates fit: for example, one shipped/client project, one research project, one systems or service project, and one experimental project.
- An About page that explains trajectory and working interests without becoming an autobiography.
- A resume, contact path, and relevant professional links that work on mobile.
- Captions, alt text, readable contrast, keyboard access, and a page that loads without depending on a dramatic intro animation.

### The skills visible beneath the surface

- framing ambiguous problems
- qualitative and participatory research
- synthesis and systems thinking
- interaction and information architecture
- visual communication and editorial layout
- prototyping across screen, physical, spatial, or multimodal contexts
- communicating with engineers, researchers, clients, and domain experts
- using AI, XR, data, or sensors with a reason rather than as decoration
- documenting outcomes and limitations honestly
- building and maintaining a responsive web presentation

### A useful project-card formula

`Project name` + `human or organisational problem` + `context/client` + `role or method` + `year/duration` + `strong cover image`.

Example structure, not a template to copy:

> A multimodal assembly assistant for IKEA customers. Interaction design, service context, prototype. 8 weeks. Team of four.

### A useful case-study formula

1. State the situation and why it matters.
2. Identify the people, system, or behaviour being designed for.
3. Show the evidence gathered and what it changed.
4. Name the constraints and the designer's role.
5. Show alternatives, failures, and the reason for the selected direction.
6. Show the final experience in use, not only isolated screens.
7. Explain the outcome, open questions, and next iteration.

## Suggested Student Assignment

### Portfolio teardown

Choose two of the eight sites: one whose visual language you admire and one whose case-study/index structure is strongest.

Record the following without using words such as “looks good” or “looks professional”:

- What is visible in the first ten seconds?
- What can a recruiter infer about the designer's role?
- How many projects can be scanned before opening one?
- What information appears on each project card?
- Where does the first case study explain context, role, and outcome?
- Which interaction improves comprehension, and which only adds ceremony?
- What would a mobile user experience differently?

### Portfolio build brief

Produce a responsive portfolio with:

- one authored visual direction
- one clear role statement
- six selected projects
- one long-form case study of at least 1,200 words or an equivalent visual narrative
- one research or systems project
- one experimental project
- project cards with real metadata
- About, Resume, Contact, and professional links
- a short reflection on what was removed from the portfolio and why

Assessment should reward clarity of thought, evidence, editing, and craft. It should not reward the most animation, the most projects, or the most expensive-looking mockups.

## Capture Caveats

- `https://www.pallaviatwork.com/` loaded an entry screen with almost no body text; the richer page was observed at `/home-page`.
- `https://sunayanadwork.framer.website/` loaded an entry screen with only the Framer shell in the inspected DOM; the richer page was observed at `/main-page`.
- Deeptam's Skillit page logged one 403 asset response during capture.
- Pallavi's observed work page logged a JavaScript console error where an HTML document was returned for a script request.
- Pranjal's Startezz page logged several 401 asset responses and repeated `NaN` console output.
- Hosted builders can expose a visually complete page while leaving sparse or platform-generated DOM text. Screenshot and DOM evidence should therefore be read together.
- Content, project order, dates, links, and deployed behaviour can change after this capture. Re-run `npm run collect` before using this as a current industry snapshot.

## Re-running the Study

From this folder:

```powershell
npm install
npm run collect
```

The collector writes a fresh `capture.json` and replaces the screenshots in `screenshots/`.
