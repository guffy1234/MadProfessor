---
name: demo-data-cleanup
description: Safely remove all strictly marked demo data files, demo index/log blocks, and empty DEMO__* folders from raw/, wiki/, and output/ while leaving all non-demo documents untouched.
---

# Remove Demo Data (`demo-data-cleanup`)

> Auto-discovered by other agents via [`.agents/skills.json`](../../../.agents/skills.json).

Use this skill when the user wants to remove demo data deployed by `demo-data-deploy` while preserving every real/non-demo document in the vault.

> **Note on `raw/` rule:** Although `raw/` is normally read-only, invoking this skill is an explicit user request to delete **only strictly verified demo-marked files** inside `raw/`, `wiki/`, and `output/`. Real files in `raw/` (and everywhere else) are strictly preserved.

## Strict Deletion Criteria (Safety Guarantee)

The cleanup script scans **only** inside `raw/`, `wiki/`, and `output/` (never touching `.claude/`, `.agents/`, `.git/`, `.obsidian/`, root docs, or `.gitkeep` files):

1. **Standalone file deletion requires BOTH markers:** A `.md` file is deleted **only if** its YAML frontmatter contains `demo: true` **AND** its content contains `<!-- MADPROFESSOR_DEMO_FILE: ... -->`.
   - Any file missing either marker — even if its filename starts with `DEMO__` or it is located inside a `DEMO__*` folder — is **left untouched** and flagged in the output for manual review.
   - Non-Markdown files (PDFs, images, DOCX, etc.) are never deleted.
2. **Shared file stripping (`wiki/index.md`, `wiki/log.md`, etc.):** Non-demo Markdown files containing `<!-- MADPROFESSOR_DEMO_START: ... -->` ... `<!-- MADPROFESSOR_DEMO_END: ... -->` blocks have **only** those blocks removed; all surrounding non-demo content stays intact.
3. **Empty demo folder pruning:** Subdirectories whose path includes a `DEMO__*` segment are removed **only if completely empty** after file deletion. Base vault folders and any folder containing non-demo files are always kept.

## Prerequisites

- Node.js (`node`) installed (no `npm install` or external packages required).

## Usage

Always recommended first — preview what will be deleted and preserved:

```powershell
node .claude/skills/demo-data-cleanup/scripts/cleanup-demo.mjs --dry-run
```

Execute cleanup:

```powershell
node .claude/skills/demo-data-cleanup/scripts/cleanup-demo.mjs
```

## Verification After Cleanup

After running the script, confirm from the summary output:
- `Deleted demo files` matches the expected demo count.
- `Cleaned shared files` shows `wiki/index.md` and `wiki/log.md` stripped cleanly.
- `Preserved non-demo files` accounts for all real notes (and check `wiki/index.md` / `wiki/log.md` if any manual edits were present).
