// HTML for every page. Styles and the search script stay inline, so a build
// is just HTML files with no other assets to copy.

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function styles(accent) {
  return `
:root {
  --accent: ${accent};
  --bg: #ffffff;
  --bg-soft: #f6f7f9;
  --fg: #16181d;
  --muted: #5c6470;
  --line: #e3e6eb;
  --code-bg: #f3f4f7;
  --radius: 10px;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f1115;
    --bg-soft: #161a21;
    --fg: #e7e9ee;
    --muted: #9aa3b0;
    --line: #242a33;
    --code-bg: #161a21;
  }
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--fg);
  font: 16px/1.65 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}
a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }
code, pre, kbd {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
  font-size: 0.9em;
}
code { background: var(--code-bg); padding: 0.15em 0.35em; border-radius: 5px; }
pre { background: var(--code-bg); padding: 16px 18px; border-radius: var(--radius); overflow-x: auto; border: 1px solid var(--line); }
pre code { background: none; padding: 0; font-size: 0.88em; }
.layout { display: grid; grid-template-columns: 264px minmax(0, 1fr); min-height: 100vh; }
.sidebar {
  border-right: 1px solid var(--line);
  padding: 22px 18px 40px;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  background: var(--bg-soft);
}
.brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 1.05rem; margin-bottom: 18px; color: var(--fg); }
.brand:hover { text-decoration: none; }
.mark {
  width: 26px; height: 26px; border-radius: 8px; flex: none;
  background: linear-gradient(135deg, var(--accent), #22d3ee);
  display: grid; place-items: center; color: #fff; font-size: 0.8rem; font-weight: 800;
}
.search { width: 100%; padding: 8px 10px; border: 1px solid var(--line); border-radius: 8px;
  background: var(--bg); color: var(--fg); font: inherit; font-size: 0.9rem; margin-bottom: 10px; }
.search:focus { outline: 2px solid var(--accent); outline-offset: 1px; }
.results { list-style: none; margin: 0 0 12px; padding: 0; font-size: 0.9rem; }
.results a { display: block; padding: 5px 8px; border-radius: 6px; color: var(--muted); }
.results a:hover { background: var(--bg); color: var(--fg); text-decoration: none; }
.results .none { padding: 5px 8px; color: var(--muted); }
.nav-group { margin: 18px 0 6px; font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); font-weight: 600; }
.nav { list-style: none; margin: 0; padding: 0; }
.nav a { display: block; padding: 6px 9px; border-radius: 7px; color: var(--muted); font-size: 0.92rem; }
.nav a:hover { background: var(--bg); color: var(--fg); text-decoration: none; }
.nav a[aria-current="page"] { background: var(--bg); color: var(--fg); font-weight: 600; box-shadow: inset 2px 0 0 var(--accent); }
.content { padding: 40px 24px 64px; }
.page { max-width: 760px; margin: 0 auto; }
.page h1 { font-size: 2rem; line-height: 1.2; margin: 0 0 18px; letter-spacing: -0.02em; }
.page h2 { font-size: 1.35rem; margin: 36px 0 12px; padding-top: 4px; }
.page h3 { font-size: 1.1rem; margin: 26px 0 8px; }
.page p, .page li { color: var(--fg); }
.page blockquote { margin: 18px 0; padding: 10px 16px; border-left: 3px solid var(--accent); background: var(--bg-soft); border-radius: 0 var(--radius) var(--radius) 0; }
.page blockquote p { margin: 0; color: var(--muted); }
.page hr { border: 0; border-top: 1px solid var(--line); margin: 32px 0; }
.page ul, .page ol { padding-left: 22px; }
.page li { margin: 5px 0; }
.page img { max-width: 100%; border-radius: var(--radius); }
.table-wrap { overflow-x: auto; margin: 18px 0; }
table { border-collapse: collapse; width: 100%; font-size: 0.92rem; }
th, td { text-align: left; padding: 9px 12px; border-bottom: 1px solid var(--line); }
th { color: var(--muted); font-weight: 600; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; }
.pager { display: flex; gap: 12px; justify-content: space-between; margin-top: 48px; border-top: 1px solid var(--line); padding-top: 18px; }
.pager a { flex: 1; padding: 12px 14px; border: 1px solid var(--line); border-radius: var(--radius); color: var(--fg); }
.pager a:hover { border-color: var(--accent); text-decoration: none; }
.pager .dir { display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); margin-bottom: 2px; }
.pager .next { text-align: right; }
.footer { max-width: 760px; margin: 0 auto; padding: 0 24px 40px; color: var(--muted); font-size: 0.85rem; }
.skip { position: absolute; left: -9999px; }
.skip:focus { left: 12px; top: 12px; background: var(--bg); padding: 8px 12px; border-radius: 6px; z-index: 10; }
@media (max-width: 820px) {
  .layout { grid-template-columns: 1fr; }
  .sidebar { position: static; height: auto; border-right: 0; border-bottom: 1px solid var(--line); }
  .content { padding: 28px 18px 48px; }
  .page h1 { font-size: 1.65rem; }
}
`;
}

const searchScript = `
(function () {
  var box = document.getElementById('q');
  var list = document.getElementById('results');
  if (!box || !list) return;
  var data = JSON.parse(document.getElementById('doczen-index').textContent);
  box.addEventListener('input', function () {
    var q = box.value.trim().toLowerCase();
    list.innerHTML = '';
    if (!q) return;
    var hits = data.filter(function (p) {
      return (p.title + ' ' + p.text).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 8);
    if (!hits.length) {
      var li = document.createElement('li');
      li.className = 'none';
      li.textContent = 'No matches';
      list.appendChild(li);
      return;
    }
    hits.forEach(function (p) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = p.url;
      a.textContent = p.title;
      li.appendChild(a);
      list.appendChild(li);
    });
  });
})();
`;

export function pageHtml({ config, page, nav, prev, next, searchIndex }) {
  const groups = [];
  for (const item of nav) {
    const last = groups[groups.length - 1];
    if (!last || last.name !== item.group) groups.push({ name: item.group, items: [] });
    groups[groups.length - 1].items.push(item);
  }

  const navHtml = groups
    .map(
      (group) => `
      ${group.name ? `<div class="nav-group">${escapeHtml(group.name)}</div>` : ''}
      <ul class="nav">
        ${group.items
          .map(
            (item) =>
              `<li><a href="${item.href}"${item.active ? ' aria-current="page"' : ''}>${escapeHtml(item.title)}</a></li>`,
          )
          .join('\n        ')}
      </ul>`,
    )
    .join('\n');

  const pager =
    prev || next
      ? `<nav class="pager" aria-label="Page navigation">
        ${prev ? `<a class="prev" href="${prev.href}"><span class="dir">Previous</span>${escapeHtml(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a class="next" href="${next.href}"><span class="dir">Next</span>${escapeHtml(next.title)}</a>` : '<span></span>'}
      </nav>`
      : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(page.title)} — ${escapeHtml(config.title)}</title>
<meta name="description" content="${escapeHtml(page.description || config.description)}">
<style>${styles(config.accent)}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="layout">
  <aside class="sidebar">
    <a class="brand" href="${nav[0] ? nav[0].root : './index.html'}"><span class="mark">D</span>${escapeHtml(config.title)}</a>
    <input class="search" id="q" type="search" placeholder="Search docs" aria-label="Search docs" autocomplete="off">
    <ul class="results" id="results"></ul>
    <nav aria-label="Docs">${navHtml}
    </nav>
  </aside>
  <main class="content" id="main">
    <article class="page">
      <h1>${escapeHtml(page.title)}</h1>
${page.html}
      ${pager}
    </article>
  </main>
</div>
<footer class="footer">${escapeHtml(config.footer || `${config.title} docs`)}</footer>
<script type="application/json" id="doczen-index">${JSON.stringify(searchIndex).replace(/</g, '\\u003c')}</script>
<script>${searchScript}</script>
</body>
</html>
`;
}

export function notFoundHtml({ config }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Not found — ${escapeHtml(config.title)}</title><style>${styles(config.accent)}</style></head>
<body><main class="content"><article class="page"><h1>Page not found</h1>
<p>This page does not exist. Go back to <a href="./index.html">the docs</a>.</p></article></main></body></html>
`;
}
