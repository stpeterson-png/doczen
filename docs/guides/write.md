---
title: Write content
order: 3
---

Each file in `docs/` becomes one page. The file path sets the page address.

## File names and addresses

| File | Page |
| --- | --- |
| `docs/index.md` | `index.html` |
| `docs/guides/install.md` | `guides/install.html` |
| `docs/guides/index.md` | `guides/index.html` |

The first folder level becomes a sidebar group. In the example above, `guides` becomes "Guides".

## Front matter

Add a block at the top of the file, between two lines of three dashes:

```markdown
---
title: Install
order: 2
description: How to add Doczen to a project.
---
```

- `title` sets the page title. Without it, Doczen uses the first heading.
- `order` sets the sidebar position. Lower numbers come first.
- `description` sets the meta description. Without it, Doczen uses the first paragraph.

## Markdown support

**Bold**, *italic*, `inline code`, [links](https://example.com) and images work as usual.

### Lists

- First item
- Second item
- Third item

1. One
2. Two
3. Three

### Quotes

> Documentation is a feature, not a folder of old notes.

### Code

````markdown
```js
export function hello(name) {
  return `Hello, ${name}`;
}
```
````

### Tables

| Column | Use |
| --- | --- |
| Left | Text |
| Right | Numbers |

## MDX files

Doczen reads `.mdx` files too, but it does not run React components. Keep the content as Markdown. A page that needs a live component needs a different tool.
