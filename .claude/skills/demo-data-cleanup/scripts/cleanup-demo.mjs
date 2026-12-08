#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILL_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(SKILL_DIR, '../../..');

const DRY_RUN = process.argv.includes('--dry-run');
const SCAN_ROOTS = ['raw', 'wiki', 'output'];

const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---/;
const DEMO_FLAG_RE = /^demo:\s*true\s*$/m;
const DEMO_FILE_SENTINEL_RE = /<!--\s*MADPROFESSOR_DEMO_FILE:\s*[\w.-]+\s*-->/;
const DEMO_BLOCK_RE = /\r?\n?<!--\s*MADPROFESSOR_DEMO_START:\s*[\w.-]+\s*-->[\s\S]*?<!--\s*MADPROFESSOR_DEMO_END:\s*[\w.-]+\s*-->/g;

function isStrictDemoFile(content) {
  const fm = content.match(FRONTMATTER_RE);
  if (!fm) return false;
  return DEMO_FLAG_RE.test(fm[1]) && DEMO_FILE_SENTINEL_RE.test(content);
}

function walkTree(dir, files = [], dirs = []) {
  if (!fs.existsSync(dir)) return { files, dirs };
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      dirs.push(full);
      walkTree(full, files, dirs);
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return { files, dirs };
}

function hasDemoDirSegment(relPath) {
  return relPath.split(/[\\/]/).some((seg) => seg.startsWith('DEMO__'));
}

function main() {
  console.log(`${DRY_RUN ? '[DRY RUN] ' : ''}Cleaning MadProfessor demo data from: ${REPO_ROOT}`);

  let deletedFiles = 0;
  let cleanedSharedFiles = 0;
  let preservedNonDemoFiles = 0;
  let removedDemoDirs = 0;
  const suspiciousPreserved = [];
  const allDirs = [];

  for (const rootName of SCAN_ROOTS) {
    const rootPath = path.join(REPO_ROOT, rootName);
    const { files, dirs } = walkTree(rootPath);
    allDirs.push(...dirs);

    for (const filePath of files) {
      const base = path.basename(filePath);
      const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, '/');

      if (base === '.gitkeep') continue;

      if (!base.toLowerCase().endsWith('.md')) {
        preservedNonDemoFiles++;
        if (base.startsWith('DEMO__')) {
          suspiciousPreserved.push(rel);
        }
        continue;
      }

      const content = fs.readFileSync(filePath, 'utf8');

      // 1. Standalone demo file: strictly requires BOTH frontmatter `demo: true` AND `MADPROFESSOR_DEMO_FILE` sentinel
      if (isStrictDemoFile(content)) {
        if (DRY_RUN) {
          console.log(`[DRY RUN] WOULD DELETE demo file: ${rel}`);
        } else {
          fs.unlinkSync(filePath);
          console.log(`DELETED demo file: ${rel}`);
        }
        deletedFiles++;
        continue;
      }

      // 2. Non-demo file that may contain sentinel-wrapped demo blocks (e.g., wiki/index.md, wiki/log.md)
      if (DEMO_BLOCK_RE.test(content)) {
        DEMO_BLOCK_RE.lastIndex = 0;
        const cleaned = content
          .replace(DEMO_BLOCK_RE, '')
          .replace(/\n{3,}/g, '\n\n')
          .trimEnd() + '\n';

        if (DRY_RUN) {
          console.log(`[DRY RUN] WOULD STRIP demo block(s) from shared file: ${rel}`);
        } else {
          fs.writeFileSync(filePath, cleaned, 'utf8');
          console.log(`STRIPPED demo block(s) from shared file: ${rel}`);
        }
        cleanedSharedFiles++;
        preservedNonDemoFiles++;
        continue;
      }

      // 3. Regular non-demo file: strictly untouched
      preservedNonDemoFiles++;
      if (base.startsWith('DEMO__')) {
        suspiciousPreserved.push(rel);
      }
    }
  }

  // 4. Prune empty DEMO__* subdirectories (deepest first; never delete non-empty or base vault folders)
  const sortedDirs = allDirs.sort((a, b) => b.length - a.length);
  for (const dirPath of sortedDirs) {
    const rel = path.relative(REPO_ROOT, dirPath).replace(/\\/g, '/');
    if (!hasDemoDirSegment(rel)) continue;

    if (!fs.existsSync(dirPath)) continue;
    const remaining = fs.readdirSync(dirPath);
    if (remaining.length === 0) {
      if (DRY_RUN) {
        console.log(`[DRY RUN] WOULD REMOVE empty demo directory: ${rel}`);
      } else {
        fs.rmdirSync(dirPath);
        console.log(`REMOVED empty demo directory: ${rel}`);
      }
      removedDemoDirs++;
    } else if (DRY_RUN) {
      // In dry-run, check whether every item inside would have been deleted
      console.log(`[DRY RUN] NOTE demo directory currently has ${remaining.length} item(s): ${rel}`);
    } else {
      console.log(`KEPT non-empty demo directory (contains non-demo files): ${rel}`);
    }
  }

  console.log('\n--- Summary ---');
  console.log(`Deleted demo files       : ${deletedFiles}`);
  console.log(`Cleaned shared files     : ${cleanedSharedFiles}`);
  console.log(`Removed empty demo dirs  : ${removedDemoDirs}`);
  console.log(`Preserved non-demo files : ${preservedNonDemoFiles}`);

  if (suspiciousPreserved.length > 0) {
    console.log('\nPreserved files starting with DEMO__ (missing strict demo markers — untouched for safety):');
    for (const p of suspiciousPreserved) {
      console.log(`  - ${p}`);
    }
  }
}

main();
