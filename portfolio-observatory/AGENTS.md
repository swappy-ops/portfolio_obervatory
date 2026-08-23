# Portfolio Observatory — Agent Instructions

## Mission

Build and maintain the Portfolio Observatory as a coherent production-quality
portfolio/data-visualization application.

Prioritize correctness, visual consistency, maintainability, and completing
the requested task over unnecessary refactoring.

---

## Commands

```bash
npm run dev      # Vite dev server on port 3000 (auto-opens browser)
npm run lint     # oxlint
npm run build    # tsc -b && vite build — this IS the typecheck
```

No test framework is configured. Verification = targeted `lint`, then `build`.

---

## CRITICAL TOKEN / CONTEXT RULES

Do NOT read the entire repository before starting a task.

Do NOT recursively inspect the project just to "understand everything".

Do NOT inspect:

- `node_modules/`, `dist/`, `build/`, `coverage/`
- `.git/`
- generated files (`src/data/*.json`)
- lockfiles unless dependency changes are relevant

Use targeted search and file inspection. Before reading a file, have a reason
related to the current task. If a task concerns one page, inspect that page
and its direct dependencies — not every page in the application.

Do not repeatedly reread files that have not changed. Do not reconstruct the
entire architecture after every instruction. The repository is the persistent
source of truth.

---

## TASK DISCIPLINE

For every implementation task:

1. Understand the requested outcome.
2. Identify the smallest relevant set of files.
3. Inspect those files.
4. Make the implementation.
5. Run targeted verification (`lint`, then `build`).
6. Fix failures.
7. Report what changed.
8. STOP.

Do not continue into unrelated improvements, proactively redesign unrelated
components, or add speculative features.

---

## LARGE TASKS

If a task affects many parts of the application, first create a concise
implementation plan containing:

- current relevant architecture
- files likely to change
- implementation order
- verification strategy

Then implement in bounded stages — Task A → verify → Task B → verify — not
one enormous autonomous session with a single final build.

---

## REPOSITORY EXPLORATION

Prefer glob, grep, targeted reads, and git diff over reading large portions
of the repository. When looking for a component, search for its name. When
looking for a route, search for the route. When looking for data usage,
search for the dataset/property. Do not open every file in `src/` unless the
task genuinely requires it.

---

## EXISTING ARCHITECTURE

Preserve the existing architecture unless the user explicitly requests
architectural changes.

Before creating a new abstraction, check whether an existing component,
utility, hook, data structure, or pattern already solves the problem. Prefer
modifying existing components over creating duplicate systems. Avoid
unnecessary dependencies.

Project facts:

- Single-page React 19 + Vite app. All routes registered in `src/App.tsx`.
- The entire dataset is provided via `DataContext` (exported from `App.tsx`);
  pages access it with `useContext(DataContext)` — do not import the JSON
  directly in pages.
- One component per page file, except `Domains.tsx`, which exports `Domains`,
  `Technologies`, and `Mediums` as three separate routes.
- Screenshots referenced by the data live outside this project in
  `../screenshots/`.

---

## UI / DESIGN

The existing visual language is authoritative.

Before creating a new UI component:

1. Inspect nearby existing components.
2. Identify their spacing, typography, layout, interaction, and responsive
   conventions.
3. Follow those conventions.

Do not introduce a new design system merely because it is convenient. Do not
replace existing styling wholesale. Do not "improve" unrelated visual
elements.

---

## DATA

Treat existing datasets and schemas as authoritative. Do not invent data
merely to make the UI look populated. If data is missing, identify the
missing data explicitly. Do not silently change the meaning of existing
fields.

Pipeline facts:

- `src/data/observatory-data.json` and `src/data/summary.json` are
  **generated** files — never hand-edit them.
- Regenerate with `node scripts/generate-data.cjs` (not an npm script).
- It reads the raw dataset from **the parent directory**:
  `../portoole-data.json` (produced by `collect.js` in `NID-Portfolio-Study/`).
  Regeneration fails without it.
- Analysis logic lives in `scripts/analysis-rules.cjs` and
  `scripts/patterns-dna.cjs`; curated questions are defined inline in
  `generate-data.cjs`.

---

## TYPESCRIPT / REACT

Follow the project's established conventions:

- `strict: false`, but `verbatimModuleSyntax: true` — use `import type` for
  type-only imports.
- `resolveJsonModule: true`: JSON imports are typed by inference, not
  interfaces; pages rely on loose typing (no shared types file exists).
- Functional components with hooks; no class components.
