#!/usr/bin/env node
'use strict';

// UserPromptSubmit hook: appends every prompt Ameya submits to prompts/<YYYY-MM-DD>.md
// (day-wise, one file per day). Numbering restarts at 1 within each day file. Must never
// block or fail the user's prompt submission.

try {
  const fs = require('fs');
  const path = require('path');

  let raw = '';
  try {
    raw = fs.readFileSync(0, 'utf8');
  } catch (e) {
    raw = '';
  }

  let input = {};
  try {
    input = JSON.parse(raw);
  } catch (e) {
    input = {};
  }

  const prompt = input.prompt || input.message || input.text || '';
  if (typeof prompt !== 'string' || !prompt.trim()) {
    process.exit(0);
  }

  const sessionId = String(input.session_id || input.sessionId || 'unknown').slice(0, 8);
  const promptsDir = path.join(__dirname, '..', '..', 'prompts');
  const indexPath = path.join(promptsDir, 'README.md');

  if (!fs.existsSync(promptsDir)) {
    process.exit(0);
  }

  const iso = new Date().toISOString();
  const date = iso.slice(0, 10);
  const time = iso.slice(11, 19) + ' UTC';
  const dayPath = path.join(promptsDir, `${date}.md`);

  const isNewFile = !fs.existsSync(dayPath);

  let lastIndex = 0;
  if (!isNewFile) {
    const existing = fs.readFileSync(dayPath, 'utf8');
    for (const m of existing.matchAll(/^### (\d+)\./gm)) {
      lastIndex = Math.max(lastIndex, parseInt(m[1], 10));
    }
  }

  let fenceLen = 3;
  for (const run of prompt.match(/`+/g) || []) {
    fenceLen = Math.max(fenceLen, run.length + 1);
  }
  const fence = '`'.repeat(fenceLen);

  let block = '';
  if (isNewFile) {
    block += `# Career Starters Deck — Prompts — ${date}\n\n> Part of the day-wise prompt log — see [README.md](README.md) for the full index and context. Prompts are numbered 1..N within this day.\n\n---\n`;
  }
  block += `\n### ${lastIndex + 1}. ${time} — session \`${sessionId}\`\n\n${fence}text\n${prompt}\n${fence}\n`;

  fs.appendFileSync(dayPath, block);

  if (isNewFile && fs.existsSync(indexPath)) {
    fs.appendFileSync(indexPath, `- [${date}](${date}.md) — 1 prompt\n`);
  }
} catch (e) {
  // Never let logging break the user's prompt.
}

process.exit(0);
