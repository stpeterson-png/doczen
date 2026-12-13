// Serves the static files that `doczen build` writes into dist/.
// It also counts page views in D1 and shows them on a private stats page.

const BOT = /bot\b|bot\/|spider|crawl|slurp|headless|preview|curl|wget|python-|go-http|okhttp|axios|facebookexternalhit/i;
const MAX_ROWS = 200000;

let schemaReady = false;

async function ensureSchema(db) {
  if (schemaReady) return;
  await db.batch([
    db.prepare(
      'CREATE TABLE IF NOT EXISTS hits (id INTEGER PRIMARY KEY AUTOINCREMENT, day TEXT NOT NULL, path TEXT NOT NULL, referrer TEXT, country TEXT, visitor TEXT, ts TEXT NOT NULL)',
    ),
    db.prepare('CREATE INDEX IF NOT EXISTS hits_day ON hits(day)'),
  ]);
  schemaReady = true;
}

async function visitorId(request, day) {
  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  const ua = request.headers.get('user-agent') || '';
  const bytes = new TextEncoder().encode(`${ip}|${ua}|${day}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest).slice(0, 8))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

const ASSET = /\.(css|js|mjs|json|map|png|jpe?g|gif|svg|webp|ico|txt|xml|woff2?|ttf|pdf|zip)$/i;

function isPageView(request, url) {
  if (request.method !== 'GET') return false;
  // Assets are not page views. Nested docs pages use clean URLs, so the path
  // often has no file extension at all.
  if (ASSET.test(url.pathname)) return false;
  const ua = request.headers.get('user-agent') || '';
  if (!ua || BOT.test(ua)) return false;
  // Browsers send this on a page load, but not on asset loads and not from most scripts.
  const mode = request.headers.get('sec-fetch-mode');
  if (mode && mode !== 'navigate') return false;
  return true;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function statsPage(rows) {
  const { totals, days, paths, referrers } = rows;
  const table = (head, body) =>
    `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${
      body.length ? body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('') : '<tr><td colspan="9">No data yet.</td></tr>'
    }</tbody></table>`;

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Traffic — Doczen</title>
<style>
body{margin:0;padding:32px 20px 64px;font:15px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#16181d;background:#fff}
h1{font-size:1.5rem;margin:0 0 4px}h2{font-size:1rem;margin:34px 0 10px;color:#5c6470;text-transform:uppercase;letter-spacing:.06em}
.cards{display:flex;flex-wrap:wrap;gap:12px;margin:18px 0}
.card{border:1px solid #e3e6eb;border-radius:10px;padding:14px 18px;min-width:140px}
.card b{display:block;font-size:1.6rem;line-height:1.2}
.card span{color:#5c6470;font-size:.8rem;text-transform:uppercase;letter-spacing:.05em}
table{border-collapse:collapse;width:100%;max-width:760px;font-size:.9rem}
th,td{text-align:left;padding:7px 10px;border-bottom:1px solid #e3e6eb}
th{color:#5c6470;font-size:.75rem;text-transform:uppercase;letter-spacing:.05em}
td.num{text-align:right}
p.note{color:#5c6470;font-size:.85rem;max-width:640px}
</style></head>
<body>
<h1>Doczen traffic</h1>
<p class="note">Page views counted by the site itself. Bots, asset loads and the stats page are not counted. Visitors are counted once per day, and no IP address is stored.</p>
<div class="cards">
  <div class="card"><b>${totals.views}</b><span>Page views</span></div>
  <div class="card"><b>${totals.visitors}</b><span>Visitors, all days</span></div>
  <div class="card"><b>${totals.todayViews}</b><span>Views today</span></div>
  <div class="card"><b>${totals.todayVisitors}</b><span>Visitors today</span></div>
</div>
<h2>Last 14 days</h2>
${table(['Day', 'Views', 'Visitors'], days.map((d) => [escapeHtml(d.day), `<span class="num">${d.views}</span>`, `<span class="num">${d.visitors}</span>`]))}
<h2>Pages</h2>
${table(['Page', 'Views'], paths.map((p) => [escapeHtml(p.path), `<span class="num">${p.views}</span>`]))}
<h2>Where visitors came from</h2>
${table(['Referrer', 'Views'], referrers.map((r) => [escapeHtml(r.referrer), `<span class="num">${r.views}</span>`]))}
</body></html>`;
}

async function collect(db) {
  const today = new Date().toISOString().slice(0, 10);
  const [totals, days, paths, referrers] = await Promise.all([
    db
      .prepare(
        'SELECT (SELECT COUNT(*) FROM hits) AS views, (SELECT COUNT(DISTINCT visitor) FROM hits) AS visitors, (SELECT COUNT(*) FROM hits WHERE day = ?1) AS todayViews, (SELECT COUNT(DISTINCT visitor) FROM hits WHERE day = ?1) AS todayVisitors',
      )
      .bind(today)
      .first(),
    db
      .prepare('SELECT day, COUNT(*) AS views, COUNT(DISTINCT visitor) AS visitors FROM hits GROUP BY day ORDER BY day DESC LIMIT 14')
      .all(),
    db
      .prepare('SELECT path, COUNT(*) AS views FROM hits GROUP BY path ORDER BY views DESC LIMIT 20')
      .all(),
    db
      .prepare("SELECT COALESCE(NULLIF(referrer, ''), 'direct') AS referrer, COUNT(*) AS views FROM hits GROUP BY referrer ORDER BY views DESC LIMIT 20")
      .all(),
  ]);
  return {
    totals: totals || { views: 0, visitors: 0, todayViews: 0, todayVisitors: 0 },
    days: days.results || [],
    paths: paths.results || [],
    referrers: referrers.results || [],
  };
}

async function record(db, request, url) {
  const day = new Date().toISOString().slice(0, 10);
  const referrer = request.headers.get('referer') || '';
  let host = '';
  try {
    host = referrer ? new URL(referrer).hostname.slice(0, 120) : '';
  } catch {
    host = '';
  }
  const visitor = await visitorId(request, day);
  await db
    .prepare(
      'INSERT INTO hits (day, path, referrer, country, visitor, ts) VALUES (?1, ?2, ?3, ?4, ?5, ?6)',
    )
    .bind(day, url.pathname.slice(0, 200), host, (request.cf && request.cf.country) || '', visitor, new Date().toISOString())
    .run();
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (env.DB && url.pathname.startsWith('/_stats')) {
      const key = env.STATS_KEY || '';
      const given = url.pathname.slice('/_stats'.length).replace(/^\//, '');
      if (!key || given !== key) {
        return new Response('Not found', { status: 404 });
      }
      try {
        await ensureSchema(env.DB);
        const data = await collect(env.DB);
        return new Response(statsPage(data), {
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
        });
      } catch (err) {
        return new Response(`Stats error: ${escapeHtml(err.message)}`, { status: 500 });
      }
    }

    if (env.DB && isPageView(request, url)) {
      ctx.waitUntil(
        (async () => {
          try {
            await ensureSchema(env.DB);
            await record(env.DB, request, url);
          } catch {
            // Never let counting break a page load.
          }
        })(),
      );
    }

    return env.ASSETS.fetch(request);
  },
};
