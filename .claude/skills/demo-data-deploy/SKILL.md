---
name: demo-data-deploy
description: Deploy a strictly marked sample university physics dataset (PHYS-101 Classical Mechanics) across raw/, wiki/, and output/ to showcase and test the Obsidian vault workflow without affecting real notes.
---

# Deploy Demo Data (`demo-data-deploy`)

> Auto-discovered by other agents via [`.agents/skills.json`](../../../.agents/skills.json).

Use this skill when the user wants to populate the `MadProfessor` vault with realistic physics professor demo data (sources, interlinked Obsidian wiki notes, problem bank, rubric, semester plan, lecture, quiz with answer key, and graded student feedback).

## Strict Demo Marking Contract

Every deployed demo document is marked in **four redundant ways** so both humans and `demo-data-cleanup` can distinguish demo data from real notes with zero ambiguity:

1. **Filename / folder prefix:** `DEMO__*` (e.g. `DEMO__simple-pendulum.md`, `DEMO__2026-fall-phys101/`).
2. **YAML frontmatter:** `demo: true`, `demo_dataset: madprofessor-v1`, and tag `demo-data`.
3. **Machine sentinel comment:** `<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->` immediately after frontmatter.
4. **Visible Obsidian warning banner:** `> [!WARNING] DEMO DATA` at the top of every demo note.

Shared vault files (`wiki/index.md`, `wiki/log.md`) receive demo entries strictly wrapped inside HTML sentinel blocks:

```markdown
<!-- MADPROFESSOR_DEMO_START: madprofessor-v1 -->
...
<!-- MADPROFESSOR_DEMO_END: madprofessor-v1 -->
```

## Prerequisites

- Node.js (`node`) installed (no `npm install` or external packages required).

## Usage

Preview what will be created/updated without modifying files:

```powershell
node .claude/skills/demo-data-deploy/scripts/deploy-demo.mjs --dry-run
```

Deploy (or idempotently refresh) the full demo dataset:

```powershell
node .claude/skills/demo-data-deploy/scripts/deploy-demo.mjs
```

## What Gets Deployed (15 Demo Files + 2 Shared Blocks)

- **`raw/` (5 files):** Textbook excerpt (`literature/`), university ECTS standard (`curriculum/`), blackboard draft (`notes-inbox/`), and 2 fictional student lab reports (`submissions/DEMO__2026-fall-phys101/lab-01-pendulum/`).
- **`wiki/` (6 files + index/log blocks):** PHYS-101 course hub, 2 atomic physics concepts (`[[DEMO__simple-harmonic-oscillator]]`, `[[DEMO__simple-pendulum]]`), 2 verified problems, and a 20-point pendulum lab rubric with misconceptions log.
- **`output/` (4 files):** Semester plan (`plans/`), Lecture 05 notes (`lectures/`), Quiz 02 with instructor key (`exams/`), and Lab 01 rubric-based student feedback + class summary (`feedback/`).

## Safety Rules

- **Never overwrites non-demo files:** If a target path already exists without both `demo: true` frontmatter and `<!-- MADPROFESSOR_DEMO_FILE: ... -->`, the script refuses to overwrite it and reports a conflict.
- **Preserves real entries in `wiki/index.md` and `wiki/log.md`:** Only appends or refreshes the `MADPROFESSOR_DEMO_START` ... `MADPROFESSOR_DEMO_END` block.
- **Reversible:** Run the companion `demo-data-cleanup` skill at any time to remove all demo data cleanly.
