---
title: Install
order: 2
---

Doczen runs on Node.js 18 or newer. It has no runtime dependencies.

## Add it to a project

Copy the `bin/` and `src/` folders, or install the package when it is on npm:

```bash
npm install doczen-cli
```

Then add the commands to `package.json`:

```json
{
  "scripts": {
    "docs:build": "doczen-cli build",
    "docs:dev": "doczen-cli dev"
  }
}
```

## Commands

```bash
doczen build            # write static files to dist/
doczen dev --port 3001  # build, then serve and rebuild on change
doczen serve --port 80  # serve an existing dist/
```

## Folder layout

```
my-project/
  doczen.json
  docs/
    index.md
    guides/
      install.md
  dist/
```

## Configuration

Put a `doczen.json` file in the project root. Every field is optional.

| Field | Type | Default | Use |
| --- | --- | --- | --- |
| `title` | string | `Doczen` | Site name in the header and the page titles |
| `description` | string | empty | Fallback meta description |
| `footer` | string | empty | Text at the bottom of every page |
| `docsDir` | string | `docs` | Folder with the Markdown files |
| `outDir` | string | `dist` | Folder for the generated site |
| `accent` | string | `#4f46e5` | Colour for links and highlights |
