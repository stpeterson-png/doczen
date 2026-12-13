---
title: Introduction
order: 1
---

Doczen turns a folder of Markdown files into a fast documentation site. It needs no framework and no build plugins.

## Why Doczen exists

The original Docz project made documentation sites from MDX files. It had 23,000 stars, and then its owner archived it. The code depended on old tools and no longer builds.

Doczen keeps the idea and drops the weight:

- Write Markdown or MDX files in `docs/`.
- Run one command.
- Get plain HTML files. No client framework. No runtime dependencies.

## Quick start

```bash
npm install
npm run build
npm run dev
```

Open `http://localhost:3001` and read your docs.

## What you get

| Feature | Detail |
| --- | --- |
| Markdown | Headings, lists, tables, quotes, code blocks, links, images |
| Front matter | `title`, `order`, `description` |
| Navigation | Grouped by folder, with previous and next links |
| Search | Client-side, no server |
| Theme | Light and dark, follows the system setting |
| Size | Zero dependencies |

## Next steps

Read [Install](guides/install.html) to add Doczen to a project, or [Write content](guides/write.html) to learn the file format.
