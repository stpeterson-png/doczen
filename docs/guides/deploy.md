---
title: Deploy
order: 4
---

The build writes plain HTML files. Any static host can serve them.

## Build

```bash
npm run build
```

The output goes to `dist/`. It has no scripts to install and no server code.

## Hosts

| Host | Setting |
| --- | --- |
| Netlify | Build command `npm run build`, publish folder `dist` |
| Vercel | Framework "Other", output folder `dist` |
| Cloudflare Pages | Build command `npm run build`, output `dist` |
| GitHub Pages | Push `dist/` to the `gh-pages` branch |
| Nginx | Copy `dist/` to the web root |

## Links

Doczen writes relative links, so the site also works in a subfolder, such as `example.com/docs/`.

## Check before you publish

1. Run `npm run build` with no errors.
2. Open `dist/index.html` in a browser.
3. Click each sidebar item.
4. Try the search box.
