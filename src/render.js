// HTML for every page. Styles and scripts stay inline, so a build is only
// HTML files. No other assets to copy.

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const JOURNEY_STEPS = [
  {
    key: 'install',
    title: 'Install Doczen',
    note: 'Run one command. Node 18 or newer is all you need.',
    code: 'npx doczen-cli build',
  },
  {
    key: 'folder',
    title: 'Make a docs folder',
    note: 'Every Markdown file in docs/ becomes one page.',
    code: 'mkdir docs',
  },
  {
    key: 'page',
    title: 'Write your first page',
    note: 'Add a title at the top, then write. That is the whole format.',
    code: 'docs/index.md',
  },
  {
    key: 'build',
    title: 'Build the site',
    note: 'The build writes plain HTML into dist/.',
    code: 'npx doczen-cli build',
  },
  {
    key: 'deploy',
    title: 'Put it online',
    note: 'Upload dist/ to any static host. No server to run.',
    code: 'dist/',
  },
  {
    key: 'share',
    title: 'Share your docs',
    note: 'Send the link to your team. Your docs are live.',
    code: 'done',
  },
];

function styles(accent) {
  return `
:root {
  --accent: ${accent};
  --accent-2: #f59e0b;
  --accent-soft: #fde8d3;
  --bg: #fffbf5;
  --bg-soft: #fdf3e6;
  --fg: #241a12;
  --muted: #7a6553;
  --line: #efdcc6;
  --code-bg: #fbf0e1;
  --radius: 12px;
  --shadow: 0 10px 30px rgba(140, 90, 40, 0.10);
}
@media (prefers-color-scheme: dark) {
  :root {
    --accent: ${accent};
    --accent-soft: #3a2716;
    --bg: #191410;
    --bg-soft: #211a14;
    --fg: #f7eee3;
    --muted: #b7a390;
    --line: #382a1e;
    --code-bg: #241c15;
    --shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  }
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background:
    radial-gradient(1100px 520px at 82% -12%, rgba(245, 158, 11, 0.16), transparent 70%),
    radial-gradient(800px 420px at -10% 8%, rgba(194, 65, 12, 0.10), transparent 70%),
    var(--bg);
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
code { background: var(--code-bg); padding: 0.15em 0.38em; border-radius: 6px; border: 1px solid var(--line); }
pre { background: var(--code-bg); padding: 16px 18px; border-radius: var(--radius); overflow-x: auto; border: 1px solid var(--line); }
pre code { background: none; padding: 0; border: 0; font-size: 0.88em; }

/* ----- layout ----- */
.layout { display: grid; grid-template-columns: 268px minmax(0, 1fr); min-height: 100vh; }
.sidebar {
  border-right: 1px solid var(--line);
  padding: 22px 18px 40px;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  background: linear-gradient(180deg, var(--bg-soft), var(--bg));
}
.brand { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 1.05rem; margin-bottom: 18px; color: var(--fg); }
.brand:hover { text-decoration: none; }
.brand:hover .mark { transform: rotate(-8deg) scale(1.06); }
.mark {
  width: 28px; height: 28px; border-radius: 9px; flex: none;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  display: grid; place-items: center; color: #fff; font-size: 0.82rem; font-weight: 800;
  box-shadow: 0 4px 12px rgba(194, 65, 12, 0.28);
  transition: transform 0.25s ease;
}
.search { width: 100%; padding: 9px 11px; border: 1px solid var(--line); border-radius: 9px;
  background: var(--bg); color: var(--fg); font: inherit; font-size: 0.9rem; margin-bottom: 10px; transition: border-color 0.2s, box-shadow 0.2s; }
.search:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
.results { list-style: none; margin: 0 0 12px; padding: 0; font-size: 0.9rem; }
.results a { display: block; padding: 6px 9px; border-radius: 7px; color: var(--muted); }
.results a:hover { background: var(--accent-soft); color: var(--fg); text-decoration: none; }
.results .none { padding: 6px 9px; color: var(--muted); }
.nav-group { margin: 20px 0 6px; font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); font-weight: 700; }
.nav { list-style: none; margin: 0; padding: 0; }
.nav a { display: block; padding: 7px 10px; border-radius: 8px; color: var(--muted); font-size: 0.92rem; transition: background 0.18s, color 0.18s, transform 0.18s; }
.nav a:hover { background: var(--accent-soft); color: var(--fg); text-decoration: none; transform: translateX(2px); }
.nav a[aria-current="page"] { background: var(--bg); color: var(--fg); font-weight: 700; box-shadow: inset 3px 0 0 var(--accent), var(--shadow); }

.content { padding: 40px 24px 64px; }
.page { max-width: 780px; margin: 0 auto; animation: rise 0.5s cubic-bezier(0.2, 0.7, 0.3, 1) both; }
.page h1 { font-size: 2.05rem; line-height: 1.18; margin: 0 0 18px; letter-spacing: -0.02em; }
.page h2 { font-size: 1.38rem; margin: 38px 0 12px; letter-spacing: -0.01em; }
.page h3 { font-size: 1.1rem; margin: 26px 0 8px; }
.page p, .page li { color: var(--fg); }
.page blockquote { margin: 18px 0; padding: 12px 16px; border-left: 3px solid var(--accent-2); background: var(--bg-soft); border-radius: 0 var(--radius) var(--radius) 0; }
.page blockquote p { margin: 0; color: var(--muted); }
.page hr { border: 0; border-top: 1px solid var(--line); margin: 32px 0; }
.page ul, .page ol { padding-left: 22px; }
.page li { margin: 5px 0; }
.page img { max-width: 100%; border-radius: var(--radius); }
.table-wrap { overflow-x: auto; margin: 18px 0; }
table { border-collapse: collapse; width: 100%; font-size: 0.92rem; }
th, td { text-align: left; padding: 9px 12px; border-bottom: 1px solid var(--line); }
th { color: var(--muted); font-weight: 700; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.05em; }
tbody tr { transition: background 0.16s; }
tbody tr:hover { background: var(--bg-soft); }

/* ----- hero ----- */
.hero { padding: 10px 0 8px; }
.eyebrow {
  display: inline-block; margin: 0 0 14px; padding: 5px 12px; border-radius: 999px;
  background: var(--accent-soft); color: var(--accent); font-size: 0.78rem; font-weight: 700;
  letter-spacing: 0.04em; text-transform: uppercase; animation: rise 0.5s 0.05s cubic-bezier(0.2,0.7,0.3,1) both;
}
.hero h1 { font-size: clamp(2rem, 4.2vw, 2.9rem); line-height: 1.1; margin: 0 0 14px; letter-spacing: -0.03em; animation: rise 0.55s 0.1s cubic-bezier(0.2,0.7,0.3,1) both; }
.hero .lede { font-size: 1.12rem; color: var(--muted); max-width: 620px; margin: 0 0 22px; animation: rise 0.55s 0.16s cubic-bezier(0.2,0.7,0.3,1) both; }
.cta { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 30px; animation: rise 0.55s 0.22s cubic-bezier(0.2,0.7,0.3,1) both; }
.btn { display: inline-block; padding: 11px 20px; border-radius: 10px; font-weight: 700; font-size: 0.95rem; transition: transform 0.18s, box-shadow 0.18s, background 0.18s; }
.btn:hover { text-decoration: none; transform: translateY(-2px); }
.btn.primary { background: linear-gradient(135deg, var(--accent), #e2650f); color: #fff; box-shadow: 0 8px 20px rgba(194, 65, 12, 0.26); }
.btn.primary:hover { box-shadow: 0 12px 26px rgba(194, 65, 12, 0.34); }
.btn.ghost { border: 1px solid var(--line); color: var(--fg); background: var(--bg); }
.btn.ghost:hover { border-color: var(--accent); color: var(--accent); }
.points { list-style: none; padding: 0; margin: 0 0 10px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
.points li {
  padding: 16px 16px 18px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--bg);
  box-shadow: 0 2px 10px rgba(140, 90, 40, 0.05);
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
  animation: rise 0.5s cubic-bezier(0.2,0.7,0.3,1) both;
}
.points li:nth-child(1) { animation-delay: 0.26s; }
.points li:nth-child(2) { animation-delay: 0.32s; }
.points li:nth-child(3) { animation-delay: 0.38s; }
.points li:hover { transform: translateY(-4px); box-shadow: var(--shadow); border-color: var(--accent); }
.points strong { display: block; margin-bottom: 4px; font-size: 0.98rem; }
.points span { color: var(--muted); font-size: 0.9rem; }
.steps-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; margin: 16px 0 6px; counter-reset: step; }
.steps-row div { position: relative; padding: 14px 14px 14px 44px; border-radius: var(--radius); background: var(--bg-soft); border: 1px solid var(--line); }
.steps-row div::before {
  counter-increment: step; content: counter(step);
  position: absolute; left: 14px; top: 14px; width: 22px; height: 22px; border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff;
  font-size: 0.75rem; font-weight: 800; display: grid; place-items: center;
}
.steps-row b { display: block; font-size: 0.94rem; }
.steps-row small { color: var(--muted); font-size: 0.85rem; }

/* ----- journey ----- */
.journey { margin: 26px 0 8px; padding: 22px; border: 1px solid var(--line); border-radius: 18px; background: var(--bg); box-shadow: var(--shadow); }
.journey-head { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; margin-bottom: 18px; }
.ring { position: relative; width: 92px; height: 92px; flex: none; }
.ring svg { transform: rotate(-90deg); }
.ring circle { fill: none; stroke-width: 9; stroke-linecap: round; }
.ring .track { stroke: var(--line); }
.ring .fill { stroke: url(#warmgrad); transition: stroke-dashoffset 0.5s cubic-bezier(0.2,0.7,0.3,1); }
.ring span { position: absolute; inset: 0; display: grid; place-items: center; font-weight: 800; font-size: 1.05rem; }
.journey h2 { margin: 0 0 4px; font-size: 1.25rem; }
.journey p.sub { margin: 0; color: var(--muted); font-size: 0.92rem; }
.badge { display: inline-block; margin: 8px 6px 0 0; padding: 4px 11px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-size: 0.78rem; font-weight: 700; }
.streak { display: inline-block; margin-top: 8px; color: var(--muted); font-size: 0.82rem; }
.steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.steps li label {
  display: grid; grid-template-columns: 22px 1fr; gap: 12px; align-items: start;
  padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; cursor: pointer;
  background: var(--bg-soft); transition: transform 0.16s, border-color 0.16s, background 0.16s;
}
.steps li label:hover { transform: translateX(3px); border-color: var(--accent); }
.steps input { position: absolute; opacity: 0; pointer-events: none; }
.tick {
  width: 22px; height: 22px; border-radius: 7px; border: 2px solid var(--line); margin-top: 2px;
  display: grid; place-items: center; transition: background 0.2s, border-color 0.2s, transform 0.2s;
}
.tick::after { content: ""; width: 5px; height: 10px; border: 2px solid #fff; border-top: 0; border-left: 0; transform: rotate(45deg) scale(0.5); opacity: 0; transition: opacity 0.2s, transform 0.2s; }
.steps input:checked + .tick { background: linear-gradient(135deg, var(--accent), var(--accent-2)); border-color: transparent; transform: scale(1.06); }
.steps input:checked + .tick::after { opacity: 1; transform: rotate(45deg) scale(1); }
.steps input:focus-visible + .tick { outline: 3px solid var(--accent-soft); outline-offset: 2px; }
.step-title { font-weight: 700; font-size: 0.96rem; }
.step-note { display: block; color: var(--muted); font-size: 0.88rem; margin-top: 2px; }
.step-code { display: inline-block; margin-top: 6px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.8rem; color: var(--accent); background: var(--code-bg); border: 1px solid var(--line); border-radius: 6px; padding: 1px 7px; }
.steps li.done label { background: var(--bg); border-color: var(--accent); }
.steps li.done .step-title { text-decoration: line-through; text-decoration-color: var(--accent-2); }
.bar { height: 8px; border-radius: 999px; background: var(--line); overflow: hidden; margin: 18px 0 12px; }
.bar i { display: block; height: 100%; width: 0; border-radius: 999px; background: linear-gradient(90deg, var(--accent), var(--accent-2)); transition: width 0.5s cubic-bezier(0.2,0.7,0.3,1); }
.journey-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.journey-foot small { color: var(--muted); font-size: 0.82rem; }
.reset { background: none; border: 1px solid var(--line); color: var(--muted); border-radius: 8px; padding: 7px 12px; font: inherit; font-size: 0.85rem; cursor: pointer; transition: border-color 0.18s, color 0.18s; }
.reset:hover { border-color: var(--accent); color: var(--accent); }

/* ----- pager and footer ----- */
.pager { display: flex; gap: 12px; justify-content: space-between; margin-top: 48px; border-top: 1px solid var(--line); padding-top: 18px; }
.pager a { flex: 0 1 auto; min-width: 220px; max-width: 48%; padding: 13px 15px; border: 1px solid var(--line); border-radius: var(--radius); color: var(--fg); background: var(--bg); transition: border-color 0.18s, transform 0.18s, box-shadow 0.18s; }
.pager a:hover { border-color: var(--accent); text-decoration: none; transform: translateY(-2px); box-shadow: var(--shadow); }
.pager .dir { display: block; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); margin-bottom: 2px; }
.pager .next { text-align: right; margin-left: auto; }
.pager .prev { margin-right: auto; }
.footer { max-width: 780px; margin: 0 auto; padding: 0 24px 40px; color: var(--muted); font-size: 0.85rem; }
.skip { position: absolute; left: -9999px; }
.skip:focus { left: 12px; top: 12px; background: var(--bg); padding: 8px 12px; border-radius: 6px; z-index: 10; }

@keyframes rise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@keyframes pop {
  0% { transform: scale(0.96); }
  60% { transform: scale(1.03); }
  100% { transform: scale(1); }
}
.journey.complete { animation: pop 0.5s ease both; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  html { scroll-behavior: auto; }
}
@media (max-width: 820px) {
  .layout { grid-template-columns: 1fr; }
  .sidebar { position: static; height: auto; border-right: 0; border-bottom: 1px solid var(--line); }
  .content { padding: 28px 18px 48px; }
  .page h1 { font-size: 1.68rem; }
  .journey { padding: 18px; }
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
      var none = document.createElement('li');
      none.className = 'none';
      none.textContent = 'No matches';
      list.appendChild(none);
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

const journeyScript = `
(function () {
  var root = document.getElementById('journey');
  if (!root) return;
  var boxes = Array.prototype.slice.call(root.querySelectorAll('input[type=checkbox]'));
  var bar = document.getElementById('jr-bar');
  var pct = document.getElementById('jr-pct');
  var ring = document.getElementById('jr-ring');
  var badge = document.getElementById('jr-badge');
  var streak = document.getElementById('jr-streak');
  var key = 'doczen:journey';
  var state = { done: [], days: 1, last: '' };

  try {
    var saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved && saved.done) state = saved;
  } catch (e) {}

  var today = new Date().toISOString().slice(0, 10);
  var yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (state.last !== today) {
    state.days = state.last === yesterday ? (state.days || 1) + 1 : 1;
    state.last = today;
    save();
  }

  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
  }

  function label(n, total) {
    if (n === 0) return 'Just started';
    if (n === total) return 'Shipped';
    if (n >= total - 1) return 'Almost there';
    if (n >= 3) return 'Builder';
    return 'First steps';
  }

  function render() {
    var total = boxes.length;
    var done = 0;
    boxes.forEach(function (box) {
      var on = state.done.indexOf(box.getAttribute('data-step')) !== -1;
      box.checked = on;
      box.closest('li').classList.toggle('done', on);
      if (on) done += 1;
    });
    var percent = total ? Math.round((done / total) * 100) : 0;
    bar.style.width = percent + '%';
    pct.textContent = percent + '%';
    var circumference = 2 * Math.PI * 40;
    if (ring) ring.style.strokeDashoffset = String(circumference - (percent / 100) * circumference);
    badge.textContent = label(done, total) + ' — ' + done + ' of ' + total;
    streak.textContent = 'Day ' + (state.days || 1) + ' with Doczen. Saved in this browser only.';
    root.classList.toggle('complete', done === total && total > 0);
  }

  boxes.forEach(function (box) {
    box.addEventListener('change', function () {
      var step = box.getAttribute('data-step');
      var i = state.done.indexOf(step);
      if (box.checked && i === -1) state.done.push(step);
      if (!box.checked && i !== -1) state.done.splice(i, 1);
      save();
      render();
    });
  });

  var reset = document.getElementById('jr-reset');
  if (reset) {
    reset.addEventListener('click', function () {
      state = { done: [], days: state.days || 1, last: today };
      save();
      render();
    });
  }

  render();
})();
`;

function heroBlock({ title, lede, links }) {
  return `<section class="hero">
  <p class="eyebrow">Docs without the setup</p>
  <h1>${escapeHtml(title)}</h1>
  <p class="lede">${escapeHtml(lede)}</p>
  <div class="cta">
    <a class="btn primary" href="${links.install}">Start the guide</a>
    <a class="btn ghost" href="${links.journey}">Track your journey</a>
  </div>
  <ul class="points">
    <li><strong>You own the files</strong><span>Plain Markdown in your repo. No lock-in, no export later.</span></li>
    <li><strong>One command, no dependencies</strong><span>Node only. No plugins to update and no build errors.</span></li>
    <li><strong>Fast pages</strong><span>Static HTML with search. Works on any host, even a folder.</span></li>
  </ul>
</section>`;
}

function journeyBlock() {
  const steps = JOURNEY_STEPS.map(
    (step) => `
      <li>
        <label>
          <input type="checkbox" data-step="${step.key}">
          <span class="tick" aria-hidden="true"></span>
          <span>
            <span class="step-title">${escapeHtml(step.title)}</span>
            <span class="step-note">${escapeHtml(step.note)}</span>
            <span class="step-code">${escapeHtml(step.code)}</span>
          </span>
        </label>
      </li>`,
  ).join('');

  return `<section class="journey" id="journey">
  <div class="journey-head">
    <div class="ring" aria-hidden="true">
      <svg width="92" height="92" viewBox="0 0 92 92">
        <defs><linearGradient id="warmgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c2410c"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs>
        <circle class="track" cx="46" cy="46" r="40"/>
        <circle class="fill" id="jr-ring" cx="46" cy="46" r="40" stroke-dasharray="251.3" stroke-dashoffset="251.3"/>
      </svg>
      <span id="jr-pct">0%</span>
    </div>
    <div>
      <h2>Your journey</h2>
      <p class="sub">Tick a step when it is done. Your progress stays in this browser.</p>
      <span class="badge" id="jr-badge">Just started — 0 of ${JOURNEY_STEPS.length}</span><br>
      <span class="streak" id="jr-streak">Day 1 with Doczen.</span>
    </div>
  </div>
  <ul class="steps">${steps}
  </ul>
  <div class="bar" aria-hidden="true"><i id="jr-bar"></i></div>
  <div class="journey-foot">
    <small>Six steps from empty folder to live docs.</small>
    <button class="reset" id="jr-reset" type="button">Reset progress</button>
  </div>
</section>`;
}

export function pageHtml({ config, page, nav, prev, next, searchIndex }) {
  const byGroup = new Map();
  for (const item of nav) {
    if (!byGroup.has(item.group)) byGroup.set(item.group, []);
    byGroup.get(item.group).push(item);
  }
  const groups = Array.from(byGroup, ([name, items]) => ({ name, items }));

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

  const body = page.hero
    ? heroBlock({ title: page.heading || page.title, lede: page.description || config.description, links: page.links })
    : `<h1>${escapeHtml(page.heading || page.title)}</h1>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(page.title)} — ${escapeHtml(config.title)}</title>
<meta name="description" content="${escapeHtml(page.description || config.description)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23c2410c'/%3E%3Ctext x='16' y='23' font-family='Arial' font-size='18' font-weight='bold' fill='white' text-anchor='middle'%3ED%3C/text%3E%3C/svg%3E">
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
      ${body}
${page.html}
      ${page.journey ? journeyBlock() : ''}
      ${pager}
    </article>
  </main>
</div>
<footer class="footer">${escapeHtml(config.footer || `${config.title} docs`)}</footer>
<script type="application/json" id="doczen-index">${JSON.stringify(searchIndex).replace(/</g, '\\u003c')}</script>
<script>${searchScript}</script>
<script>${journeyScript}</script>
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
