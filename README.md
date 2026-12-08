# MadProfessor

AI-assisted Obsidian workspace and agent harness for a university physics professor — organizing source materials, a curated physics knowledge base, lecture plans, lectures, exams, and student work feedback.

## Workspace Architecture (`raw/` → `wiki/` → `output/`)

This folder is designed to be opened directly as an **Obsidian Vault** (native Markdown + LaTeX math rendering + `[[wikilinks]]`) and operated alongside AI coding agents (`AGENTS.md` / `CLAUDE.md`).

```text
.
├── raw/                         # Immutable inputs (AI reads only; never overwrites)
│   ├── literature/              # Textbooks, papers, PDFs, reference materials
│   ├── curriculum/              # University standards, department templates, schedules
│   ├── notes-inbox/             # Rough notes, blackboard photos, old slides, voice transcripts
│   └── submissions/             # Incoming student works (labs, homeworks, exams to grade)
├── wiki/                        # Living Obsidian Knowledge Base (curated by professor + AI)
│   ├── index.md                 # Master catalog of courses, concepts, problems & rubrics
│   ├── log.md                   # Chronological log of wiki ingestions and updates
│   ├── courses/                 # Course hubs (outcomes, structure, links to modules)
│   ├── concepts/                # Atomic physics notes (laws, derivations, notation)
│   ├── problems/                # Reusable problem bank (by topic & difficulty)
│   └── rubrics/                 # Grading rubrics, lab checklists, common student mistakes
├── output/                      # Ready-to-use deliverables produced for students & university
│   ├── plans/                   # Semester syllabi, course plans, lesson schedules
│   ├── lectures/                # Finished lecture notes, slides, handouts (MD / PDF)
│   ├── exams/                   # Exam tickets, quizzes, problem sets, solution keys
│   └── feedback/                # Graded student reviews, feedback sheets, error summaries
├── .claude/skills/              # Canonical AI skill definitions (<skill-name>/SKILL.md)
├── .agents/skills.json          # Redirects agent skill discovery to .claude/skills/
├── AGENTS.md                    # Canonical workspace contract & instructions for AI agents
└── CLAUDE.md                    # Reference to AGENTS.md for Claude Code
```

## How the 3 Layers Work Together

1. **`raw/` (Source of Truth / Inbox):** Drop PDFs, university requirements, old slides, or student submissions here. AI agents treat `raw/` as **read-only** so original files are never corrupted.
2. **`wiki/` (Knowledge Base):** Distilled, interlinked Markdown notes using Obsidian `[[wikilinks]]` and LaTeX math (`$...$`, `$$...$$`). Instead of re-reading huge textbooks every time, the professor and AI maintain consistent notation, derivations, problem banks, and rubrics here.
3. **`output/` (Deliverables):** Clean, student-facing or administrative artifacts generated from `wiki/` and `raw/` — lecture handouts, semester plans, exam variants, and structured feedback on student work.

## Recommended Course Organization Convention

When adding course-specific materials inside `raw/submissions/` or `output/*`, group by `<year>-<term>-<course-slug>/`, for example:

- `raw/submissions/2026-fall-mechanics/lab-01/`
- `output/lectures/2026-fall-mechanics/`
- `output/exams/2026-fall-mechanics/`
- `output/feedback/2026-fall-mechanics/lab-01/`

## Obsidian Setup

1. Open Obsidian → **Open folder as vault** → select this directory (`MadProfessor`).
2. Math rendering (`$...$` and `$$...$$`) works out of the box in Obsidian.
3. `.obsidian/` is gitignored so personal UI layout and plugins stay local.

## Adding AI Skills

Reusable workflows (e.g., generating PDFs, creating exam variants, grading lab reports) live in a single place:
- Author the skill in `.claude/skills/<skill-name>/SKILL.md` (auto-discovered by other agents via [`.agents/skills.json`](.agents/skills.json))
- Register it in the **Skills** section of [`AGENTS.md`](AGENTS.md) ([`CLAUDE.md`](CLAUDE.md) references `AGENTS.md` automatically).
