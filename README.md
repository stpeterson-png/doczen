# Doczen

A small, fast static documentation site generator. Write Markdown, get a docs site with a sidebar, search, previous and next links, and a light or dark theme.

Doczen is a rebuild of [Docz](https://github.com/pedronauck/docz). The Docz project was archived by its owner after 23,000 stars, and its build tools no longer work. Doczen keeps the idea and removes the dependencies. It does not use the Docz name or code.

## Use

```bash
npm install
npm run build     # writes dist/
npm run dev       # serves on http://localhost:3001 and rebuilds on change
```

Node.js 18 or newer. No runtime dependencies.

## How it works

1. Read every `.md` and `.mdx` file in `docs/`.
2. Parse the front matter and the Markdown.
3. Write one HTML file per page into `dist/`.

Styles and the search script are inline, so the output is only HTML files.

## Configuration

Put `doczen.json` in the project root:

```json
{
  "title": "Doczen",
  "description": "Documentation, built fast.",
  "footer": "MIT licensed",
  "docsDir": "docs",
  "outDir": "dist",
  "accent": "#4f46e5"
}
```

## Owner

This project is owned and controlled by Sheron Prashanth. Contact: Sheronprashanth56@gmail.com

## Licence

MIT. See [LICENSE](LICENSE). The project is inspired by Docz (MIT), but shares no code with it.
