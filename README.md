![MadProfessor — AI-assisted Obsidian workspace for university physics](assets/madprofessor-banner.jpg)

# MadProfessor

AI-assisted Obsidian workspace and agent harness for a university physics professor — organizing source materials, a curated physics knowledge base, lecture plans, lectures, exams, and student work feedback.

## Getting Started

### 1. Get This Repository

Clone it with Git:

```bash
git clone https://github.com/guffy1234/MadProfessor.git
```

Or click **Code → Download ZIP** on [GitHub](https://github.com/guffy1234/MadProfessor) and extract it to a folder on your computer (for example, `C:\MadProfessor` or `~/MadProfessor`).

> [!NOTE] Connect to Your Own Private Repository
> If you cloned this repository and want to version-control your own lectures, exams, and student feedback, disconnect from the original repo and push to your own (**private** recommended) repository:
>
> ```bash
> git remote remove origin
> git remote add origin https://github.com/<your-username>/<your-private-repo>.git
> git push -u origin main
> ```
>
> *(If you downloaded the ZIP instead, run `git init -b main && git add -A && git commit -m "Initial commit"` first — or simply ask Antigravity to set up your repository.)*

### 2. Install & Connect Obsidian (Your Knowledge Base Viewer/Editor)

1. **Download:** Go to [obsidian.md/download](https://obsidian.md/download) and download the installer for your OS (Windows, macOS, or Linux).
2. **Install:** Run the downloaded installer and launch Obsidian.
3. **Add as a Vault:**
   - On the welcome screen (or via the **Vault Switcher** icon in the bottom-left corner), find **Open folder as vault** and click **Open**.
   - Select your local `MadProfessor` folder.
4. **Verify:** Open [`wiki/index.md`](wiki/index.md) — Obsidian renders LaTeX formulas (`$...$`, `$$...$$`) and `[[wikilinks]]` out of the box. Local UI settings (`.obsidian/`) are automatically ignored by Git.

### 3. Install & Connect Google Antigravity (Your AI Agent)

1. **Download:** Go to [antigravity.google](https://antigravity.google) and download the installer for your OS (Windows, macOS, or Linux).
2. **Install:** Run the installer, launch Antigravity, and sign in with your Google account.
3. **Add the Project:**
   - **Antigravity App:** Open **Projects** in the left sidebar → add/open your local `MadProfessor` folder.
   - **Antigravity IDE:** Click **File → Open Folder…** and select your local `MadProfessor` folder.
4. **Start Working:** Antigravity automatically reads [`AGENTS.md`](AGENTS.md) and discovers project skills via [`.agents/skills.json`](.agents/skills.json).
   - *(Optional)* Install [Node.js (LTS)](https://nodejs.org/) if you want to run the included demo-data scripts directly.
   - Try asking the agent: *"Remove all demo data using `demo-data-cleanup`"* when you are ready to replace the sample PHYS-101 files with your own courses (or *"Run `demo-data-deploy`"* anytime to restore the sample dataset).

> [!TIP] Fewer Approval Prompts (Turbo Mode)
> Once you are comfortable with how the agent works in this workspace (especially with Git version history or backups in place), you can switch Antigravity's execution policy to **Turbo** mode in **Settings** to significantly reduce the number of manual approval prompts during multi-step tasks.

---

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

## Adding AI Skills

Reusable workflows (e.g., generating PDFs, creating exam variants, grading lab reports) live in a single place:
- Author the skill in `.claude/skills/<skill-name>/SKILL.md` (auto-discovered by other agents via [`.agents/skills.json`](.agents/skills.json))
- Register it in the **Skills** section of [`AGENTS.md`](AGENTS.md) ([`CLAUDE.md`](CLAUDE.md) references `AGENTS.md` automatically).
