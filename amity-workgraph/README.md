# Amity WorkGraph

> The institutional talent graph. Next-phase product emerging from the
> [NID Portfolio Study](../README.md).

## Problem

Student capability is scattered across portfolios, resumes, transcripts of
conversations, and LinkedIn profiles. When a company asks for candidates, when
an exhibition needs work, or when a guest lecture needs the right audience,
there is no structured way to answer "who is out there, what can they do, and
what have they actually made?"

The Portfolio Observatory proved the thesis on a small scale: eight portfolios,
captured and structured, immediately surfaced patterns that raw browsing never
would. WorkGraph productizes that idea for an entire institution.

## Core concept

Turn fragmented student/portfolio information into a **searchable talent graph**
that connects students to companies, internships, events, and opportunities —
and keeps itself up to date.

## What it does

### 1. Structured student database

A single source of truth containing people, skills, specializations, projects,
and portfolio status. Every student becomes a queryable record instead of a
folder of PDFs and URLs.

### 2. Formal intake pipeline

Information is collected through a formal intake sheet plus a structured
interview process. Interview transcripts are converted into structured records
— the same capture-to-structure move the Observatory applied to portfolio
websites.

### 3. Derived opportunity intelligence

Job profiles and target company types are derived *from* the accumulated
student data (not assumed up front), then mapped against real companies to
identify placement and internship opportunities.

### 4. Beyond placements

Placements are one output among several first-class workstreams:

- exhibitions and shows
- seminars and events
- portfolio review sessions
- classes and workshops
- guest lectures

Each is an event type in the graph connecting students, faculty, and external
partners.

### 5. Internal dashboard

An internal-facing dashboard showing students and their structured information:
skills, projects, portfolio status and links, with connections out to live
profiles (e.g. LinkedIn).

### 6. Profile freshness

Periodic scraping/monitoring of public profiles (LinkedIn, personal sites) so
the graph reflects what students are actually doing now, not what they wrote
in an intake form two years ago. Public-data-only, rate-limited, with per-source
terms respected.

## Architecture direction

| Layer | Choice |
|---|---|
| Storage | PostgreSQL (relational core: students, skills, projects, companies, events) |
| Ingest | Intake forms + structured interviews + web/profile scrapers |
| Derivation | Skills taxonomy and job/company profiles computed from accumulated data |
| Interface | Internal dashboard; query layer for placement/event matching |

Sketch of the relational core:

```text
students ──< student_skills >── skills
students ──< projects          students ──< portfolio_snapshots
companies ──< opportunities >── students
events   ──< event_participants >── students / companies / faculty
```

## Roadmap

1. **Schema** — define PostgreSQL schema and intake-sheet fields.
2. **Pilot ingest** — run the formal intake/interview process with a first
   cohort; convert transcripts to records.
3. **Dashboard v1** — browse/search students by skill, specialization, project.
4. **Matching** — derive job profiles and company targets from real data;
   match against placement/internship openings.
5. **Events module** — exhibitions, guest lectures, sessions as graph entities.
6. **Refresh loop** — scheduled profile monitoring to keep records current.

## Relationship to the Portfolio Study

- **NID Portfolio Study** (`..`): research phase — what does a strong portfolio
  look like, captured and analyzed at small scale.
- **Amity WorkGraph** (this): product phase — the same structure-and-connect
  move applied institutionally, across all students, companies, and events.

## Status

Planning. This document seeds the separate product repository.
