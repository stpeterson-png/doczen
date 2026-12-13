#!/usr/bin/env node
import path from 'node:path';
import { build } from '../src/build.js';
import { serve } from '../src/server.js';

const args = process.argv.slice(2);
const cmd = args[0] || 'help';
const root = process.cwd();

function flag(name, fallback) {
  const i = args.indexOf(`--${name}`);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
}

function help() {
  console.log(`doczen

Usage:
  doczen build            Build the site into dist/
  doczen dev [--port N]   Build, then serve with reload on file change
  doczen serve [--port N] Serve an existing dist/

Options:
  --port N     Port to listen on (default 3001)
  --out DIR    Output folder (default from doczen.json, then dist)
`);
}

try {
  if (cmd === 'build') {
    const result = build(root, { outDir: flag('out'), docsDir: flag('docs') });
    console.log(`doczen: built ${result.pages} page(s) into ${result.outDir}`);
  } else if (cmd === 'dev') {
    const port = Number(flag('port', 3001));
    const first = build(root, { outDir: flag('out'), docsDir: flag('docs') });
    serve({ root: path.resolve(root, first.outDir), port, onChange: () => {
      try {
        build(root, { outDir: flag('out'), docsDir: flag('docs') });
        console.log('doczen: rebuilt');
      } catch (err) {
        console.error(`doczen: rebuild failed: ${err.message}`);
      }
    } });
    console.log(`doczen: serving ${first.outDir} on http://localhost:${port}`);
  } else if (cmd === 'serve') {
    const port = Number(flag('port', 3001));
    serve({ root: path.resolve(root, flag('out', 'dist')), port });
    console.log(`doczen: serving http://localhost:${port}`);
  } else {
    help();
  }
} catch (err) {
  console.error(`doczen: ${err.message}`);
  process.exit(1);
}
