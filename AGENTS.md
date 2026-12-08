# AGENTS.md

This repository is an Obsidian vault and AI-assisted workspace for a university physics professor. It organizes source materials, a curated physics knowledge base, course plans, lectures, exams, and student work feedback.

## Workspace Layout (`raw/` → `wiki/` → `output/`)

- **`raw/` (Read-Only Inputs):**
  - `raw/literature/` — Textbooks, research papers, PDFs, reference excerpts.
  - `raw/curriculum/` — University curriculum standards, credit requirements, schedules, official templates.
  - `raw/notes-inbox/` — Unprocessed drafts, blackboard photos, old slides, voice transcripts.
  - `raw/submissions/` — Incoming student works (homeworks, lab reports, exam scripts) organized by `<year>-<term>-<course>/<assignment>/`.
- **`wiki/` (Curated Obsidian Knowledge Base):**
  - [`wiki/index.md`](wiki/index.md) — Master catalog of courses, concepts, problems, and rubrics.
  - [`wiki/log.md`](wiki/log.md) — Append-only chronological log of ingestions and major updates.
  - `wiki/courses/` — Course hubs linking learning outcomes, topics, and modules.
  - `wiki/concepts/` — Atomic physics notes (definitions, laws, derivations, standard notation).
  - `wiki/problems/` — Reusable physics problem bank tagged by topic and difficulty.
  - `wiki/rubrics/` — Grading rubrics, lab checklists, and recurring student misconceptions.
- **`output/` (Generated Deliverables):**
  - `output/plans/` — Semester syllabi, course plans, weekly lesson schedules.
  - `output/lectures/` — Finished lecture notes, slide decks, and student handouts.
  - `output/exams/` — Exam variants/tickets, quizzes, problem sets, and instructor answer keys.
  - `output/feedback/` — Graded student feedback sheets and class-wide error summaries.

## Working Rules for Agents

1. **Never modify or delete files in `raw/`.** Treat `raw/` strictly as immutable source input unless the user explicitly asks to move/archive a file.
2. **Keep `wiki/` clean, atomic, and Obsidian-compatible:**
   - Use Obsidian `[[wikilinks]]` to connect related concepts, courses, problems, and rubrics.
   - Use standard LaTeX math (`$...$` inline, `$$...$$` display) so Obsidian MathJax renders formulas natively.
   - Whenever you create or substantially update notes in `wiki/`, update [`wiki/index.md`](wiki/index.md) and append a brief dated entry to [`wiki/log.md`](wiki/log.md).
3. **Write deliverables to `output/`.** Group course-specific files under `<year>-<term>-<course-slug>/` when applicable (e.g., `output/lectures/2026-fall-mechanics/`).
4. **Verify physics rigor.** Double-check dimensional analysis, SI units, signs, boundary conditions, and intermediate algebraic steps in derivations, problem solutions, and grading feedback.
5. **Grading & feedback hygiene:**
   - Base feedback on the rubric in `wiki/rubrics/` (if present) and the exact student work in `raw/submissions/`.
   - Never fabricate student quotes or scores; flag illegible or ambiguous parts explicitly for professor review.
   - Record recurring class-wide misconceptions in `wiki/rubrics/` when useful for future lectures.
6. **Single source of truth:** `AGENTS.md` is the canonical instruction file (referenced by `CLAUDE.md`). Author all skills once under `.claude/skills/<skill-name>/SKILL.md` — `.agents/skills.json` redirects agent discovery there automatically.

## Skills

*(Primary location: `.claude/skills/`, auto-discovered via `.agents/skills.json`.)*

### Workspace & Demo Data
- Deploy Demo Data: [`.claude/skills/demo-data-deploy/SKILL.md`](.claude/skills/demo-data-deploy/SKILL.md)
- Remove Demo Data: [`.claude/skills/demo-data-cleanup/SKILL.md`](.claude/skills/demo-data-cleanup/SKILL.md)
