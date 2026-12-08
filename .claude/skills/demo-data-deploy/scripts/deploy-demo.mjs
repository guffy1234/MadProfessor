#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILL_DIR = path.resolve(__dirname, '..');
const FIXTURES_DIR = path.join(SKILL_DIR, 'fixtures');
const FRAGMENTS_DIR = path.join(SKILL_DIR, 'fragments');
const REPO_ROOT = path.resolve(SKILL_DIR, '../../..');

const DRY_RUN = process.argv.includes('--dry-run');

const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---/;
const DEMO_FLAG_RE = /^demo:\s*true\s*$/m;
const DEMO_FILE_SENTINEL_RE = /<!--\s*MADPROFESSOR_DEMO_FILE:\s*[\w.-]+\s*-->/;
const DEMO_BLOCK_RE = /\r?\n?<!--\s*MADPROFESSOR_DEMO_START:\s*[\w.-]+\s*-->[\s\S]*?<!--\s*MADPROFESSOR_DEMO_END:\s*[\w.-]+\s*-->/g;

function isStrictDemoFile(content) {
  const fm = content.match(FRONTMATTER_RE);
  if (!fm) return false;
  return DEMO_FLAG_RE.test(fm[1]) && DEMO_FILE_SENTINEL_RE.test(content);
}

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

function upsertDemoBlock(targetFile, fragmentPath) {
  const fragment = fs.readFileSync(fragmentPath, 'utf8').trim();
  const rel = path.relative(REPO_ROOT, targetFile).replace(/\\/g, '/');

  let existing = '';
  if (fs.existsSync(targetFile)) {
    existing = fs.readFileSync(targetFile, 'utf8');
  }

  let updated;
  if (DEMO_BLOCK_RE.test(existing)) {
    DEMO_BLOCK_RE.lastIndex = 0;
    updated = existing.replace(DEMO_BLOCK_RE, `\n${fragment}`).replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
  } else {
    const base = existing.trimEnd();
    updated = base ? `${base}\n\n${fragment}\n` : `${fragment}\n`;
  }

  if (DRY_RUN) {
    console.log(`[DRY RUN] WOULD UPDATE shared file: ${rel}`);
    return 'updated';
  }

  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, updated, 'utf8');
  console.log(`UPDATED shared file: ${rel}`);
  return 'updated';
}

function main() {
  if (!fs.existsSync(FIXTURES_DIR)) {
    console.error(`ERROR: Fixtures directory not found at ${FIXTURES_DIR}`);
    process.exit(1);
  }

  console.log(`${DRY_RUN ? '[DRY RUN] ' : ''}Deploying MadProfessor demo dataset into: ${REPO_ROOT}`);

  const fixtureFiles = walkFiles(FIXTURES_DIR);
  let created = 0;
  let updated = 0;
  let conflicts = 0;

  for (const srcPath of fixtureFiles) {
    const relPath = path.relative(FIXTURES_DIR, srcPath);
    const topDir = relPath.split(path.sep)[0];
    if (!['raw', 'wiki', 'output'].includes(topDir)) {
      console.error(`SKIPPED invalid fixture outside raw/wiki/output: ${relPath}`);
      continue;
    }

    const content = fs.readFileSync(srcPath, 'utf8');
    if (!isStrictDemoFile(content)) {
      console.error(`ABORT: Fixture lacks strict demo markers (demo: true + MADPROFESSOR_DEMO_FILE): ${relPath}`);
      process.exit(1);
    }

    const destPath = path.join(REPO_ROOT, relPath);
    const displayRel = relPath.replace(/\\/g, '/');

    if (fs.existsSync(destPath)) {
      const destContent = fs.readFileSync(destPath, 'utf8');
      if (!isStrictDemoFile(destContent)) {
        console.warn(`CONFLICT (non-demo file exists, refusing to overwrite): ${displayRel}`);
        conflicts++;
        continue;
      }
      if (DRY_RUN) {
        console.log(`[DRY RUN] WOULD REFRESH demo file: ${displayRel}`);
      } else {
        fs.writeFileSync(destPath, content, 'utf8');
        console.log(`REFRESHED demo file: ${displayRel}`);
      }
      updated++;
    } else {
      if (DRY_RUN) {
        console.log(`[DRY RUN] WOULD CREATE demo file: ${displayRel}`);
      } else {
        fs.mkdirSync(path.dirname(destPath), { recursive: true });
        fs.writeFileSync(destPath, content, 'utf8');
        console.log(`CREATED demo file: ${displayRel}`);
      }
      created++;
    }
  }

  // Update shared index & log files with sentinel-wrapped demo blocks
  upsertDemoBlock(
    path.join(REPO_ROOT, 'wiki', 'index.md'),
    path.join(FRAGMENTS_DIR, 'wiki-index-block.md')
  );
  upsertDemoBlock(
    path.join(REPO_ROOT, 'wiki', 'log.md'),
    path.join(FRAGMENTS_DIR, 'wiki-log-block.md')
  );

  console.log('\n--- Summary ---');
  console.log(`Created demo files : ${created}`);
  console.log(`Refreshed demo files: ${updated}`);
  console.log(`Non-demo conflicts : ${conflicts}`);
  console.log(`Shared files synced: 2 (wiki/index.md, wiki/log.md)`);

  if (conflicts > 0) {
    process.exitCode = 2;
  }
}

main();
