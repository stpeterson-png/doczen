import fs from 'node:fs';
import path from 'node:path';
import { parseMarkdown } from './markdown.js';
import { pageHtml, notFoundHtml } from './render.js';

const EXTS = new Set(['.md', '.mdx']);

function walk(dir, base = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, base, out);
    else if (EXTS.has(path.extname(entry.name))) out.push(path.relative(base, full));
  }
  return out;
}

function readConfig(root) {
  const defaults = {
    title: 'Doczen',
    description: 'Documentation, built fast.',
    footer: '',
    docsDir: 'docs',
    outDir: 'dist',
    accent: '#4f46e5',
  };
  const file = path.join(root, 'doczen.json');
  if (!fs.existsSync(file)) return defaults;
  try {
    return { ...defaults, ...JSON.parse(fs.readFileSync(file, 'utf8')) };
  } catch (err) {
    console.error(`doczen: doczen.json is not valid JSON (${err.message}). Using defaults.`);
    return defaults;
  }
}

const toPosix = (p) => p.split(path.sep).join('/');

function href(fromFile, toFile) {
  const rel = toPosix(path.relative(path.dirname(fromFile), toFile));
  return rel.startsWith('.') ? rel : `./${rel}`;
}

function firstParagraph(text) {
  const line = text
    .split('\n')
    .find((l) => l.trim() && !l.startsWith('#') && !l.startsWith('```') && !l.trim().startsWith('---'));
  return line ? line.replace(/[#*`>]/g, '').trim().slice(0, 160) : '';
}

function groupOf(url, title) {
  const parts = url.split('/');
  if (parts.length < 2) return '';
  const dir = parts[0];
  return dir
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
    .trim();
}

export function build(root = process.cwd(), options = {}) {
  const config = { ...readConfig(root), ...Object.fromEntries(Object.entries(options).filter(([, v]) => v)) };
  const docsRoot = path.join(root, config.docsDir);
  const outRoot = path.join(root, config.outDir);

  if (!fs.existsSync(docsRoot)) {
    throw new Error(`No "${config.docsDir}/" folder found in ${root}`);
  }

  const files = walk(docsRoot);
  if (!files.length) throw new Error(`No .md or .mdx files in ${config.docsDir}/`);

  const pages = files.map((rel) => {
    const source = fs.readFileSync(path.join(docsRoot, rel), 'utf8');
    const parsed = parseMarkdown(source);
    const url = toPosix(rel).replace(/\.mdx?$/, '.html');
    const fromName = path.basename(rel).replace(/\.mdx?$/, '');
    const title =
      parsed.data.title ||
      (parsed.headings.find((h) => h.level === 1) || {}).text ||
      (fromName === 'index' ? config.title : fromName.replace(/[-_]/g, ' '));

    return {
      rel,
      url,
      title,
      order: parsed.data.order !== undefined ? Number(parsed.data.order) : 999,
      description: parsed.data.description || '',
      heading: parsed.data.heading || '',
      html: parsed.html,
      headings: parsed.headings,
      text: parsed.text,
      hero: parsed.data.hero === 'true' || parsed.data.hero === true,
      journey: parsed.data.journey === 'true' || parsed.data.journey === true,
      source,
    };
  });

  pages.sort((a, b) => a.order - b.order || a.url.localeCompare(b.url));

  const searchIndex = pages.map((page) => ({
    title: page.title,
    url: page.url,
    text: `${page.text}\n${page.headings.map((h) => h.text).join(' ')}`.slice(0, 4000),
  }));

  fs.rmSync(outRoot, { recursive: true, force: true });
  fs.mkdirSync(outRoot, { recursive: true });

  pages.forEach((page, index) => {
    const nav = pages.map((other) => ({
      title: other.title,
      href: href(page.url, other.url),
      group: groupOf(other.url, other.title),
      active: other.url === page.url,
      root: href(page.url, 'index.html'),
    }));

    const prev = index > 0 ? { href: href(page.url, pages[index - 1].url), title: pages[index - 1].title } : null;
    const next =
      index < pages.length - 1 ? { href: href(page.url, pages[index + 1].url), title: pages[index + 1].title } : null;

    const html = pageHtml({
      config,
      page: {
        title: page.title,
        html: page.html,
        hero: page.hero,
        journey: page.journey,
        heading: page.heading,
        links: {
          install: href(page.url, 'guides/install.html'),
          journey: href(page.url, 'journey.html'),
        },
        description: page.description || firstParagraph(page.text),
      },
      nav,
      prev,
      next,
      searchIndex: searchIndex.map((entry) => ({ ...entry, url: href(page.url, entry.url) || './index.html' })),
    });

    const outPath = path.join(outRoot, page.url);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html);
  });

  fs.writeFileSync(path.join(outRoot, '404.html'), notFoundHtml({ config }));
  fs.writeFileSync(
    path.join(outRoot, 'robots.txt'),
    `User-agent: *\nAllow: /\n`,
  );

  return { pages: pages.length, outDir: toPosix(path.relative(root, outRoot)) || '.', config };
}
