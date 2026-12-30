// The /history dashboard: plain HTML with <details> rows, so it needs no scripts.

const escape = value => String(value ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const device = ua => {
  const os = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android'
    : /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'Unknown';
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox|FxiOS/.test(ua) ? 'Firefox'
    : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'browser';
  return `${os} · ${browser}`;
};

// Same address, browser and screen is treated as the same person
export const visitorKey = e => `${e.ip}|${e.browser}|${e.screen}`;

const group = events => {
  const visitors = new Map();
  for (const event of events) {
    const key = visitorKey(event);
    if (!visitors.has(key)) visitors.set(key, []);
    visitors.get(key).push(event); // newest first
  }
  return [...visitors.values()];
};

const top = (values, n = 5) => {
  const counts = new Map();
  for (const v of values) if (v) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]).slice(0, n);
};

const when = iso => new Date(iso).toLocaleString('en-GB', { timeZone: 'Asia/Muscat', dateStyle: 'medium', timeStyle: 'medium' });

const table = rows =>
  `<table>${rows.filter(([, v]) => v).map(([k, v]) => `<tr><th>${escape(k)}</th><td>${escape(v)}</td></tr>`).join('')}</table>`;

const visitor = events => {
  const latest = events[0];
  const commands = events.filter(e => e.command).reverse();
  const visits = new Set(events.map(e => e.session)).size;
  const shared = events.find(e => e.scan);
  let scan = {};
  try {
    scan = shared ? JSON.parse(shared.scan) : {};
  } catch {
    // ignore a damaged record
  }

  return `<details>
<summary><b>${escape(device(latest.browser))}</b><span>${escape([latest.city, latest.country].filter(Boolean).join(', ') || 'Unknown place')}</span><span>${visits} visit${visits === 1 ? '' : 's'} · ${commands.length} command${commands.length === 1 ? '' : 's'}${shared ? ' · shared scan' : ''}</span><time>${escape(when(latest.time))}</time></summary>
<div class="body">
<section><h3>Details</h3>${table([
    ['IP address', latest.ip],
    ['Location', [latest.city, latest.region, latest.country].filter(Boolean).join(', ')],
    ['Internet provider', latest.network],
    ['Time zone', latest.timezone],
    ['Screen', latest.screen],
    ['Languages', latest.language],
    ['Came from', latest.referrer],
    ['Browser', latest.browser],
    ['First seen', when(events[events.length - 1].time)],
    ['Last seen', when(latest.time)],
  ])}</section>
<section><h3>Commands</h3>${commands.length ? `<ol>${commands.map(e => `<li><code>${escape(e.command)}</code> <small>${escape(e.kind)} · ${escape(when(e.time))}</small></li>`).join('')}</ol>` : '<p>None yet.</p>'}</section>
${shared ? `<section><h3>Scan shared by the visitor</h3>${table(Object.entries(scan))}</section>` : ''}
<form method="post" action="/history">
<input type="hidden" name="key" value="${escape(visitorKey(latest))}">
<button name="action" value="delete">Delete this visitor</button>
</form>
</div>
</details>`;
};

export const historyPage = (events, query) => {
  const needle = query.toLowerCase();
  const all = group(events);
  const shown = needle
    ? all.filter(list => list.some(e => Object.values(e).join(' ').toLowerCase().includes(needle)))
    : all;
  const card = (label, value) => `<div class="card"><b>${escape(value)}</b>${escape(label)}</div>`;
  const chart = (title, rows) =>
    `<div class="card list"><h3>${title}</h3>${rows.map(([k, n]) => `<p><span>${escape(k)}</span><span>${n}</span></p>`).join('') || '<p>Nothing yet</p>'}</div>`;

  return `<!DOCTYPE html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Visitor history</title>
<style>
body{margin:0;padding:1.25rem;background:#1d2a35;color:#cbd5e1;font:14px/1.5 ui-monospace,monospace}
main{max-width:1000px;margin:auto}h1,h3,summary b,.card b{color:#05ce91}h3{font-size:14px;margin:0 0 .5rem}
a{color:#ff9d00}.grid{display:grid;gap:.75rem;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:.75rem}
.card,details{border:1px solid #33475a;border-radius:8px;background:#22313e}.card{padding:.75rem 1rem}.card b{display:block;font-size:26px}
.list p{display:flex;justify-content:space-between;gap:1rem;margin:0;overflow-wrap:anywhere}
details{margin-bottom:.5rem}summary{display:flex;flex-wrap:wrap;gap:.25rem 1.5rem;padding:.75rem 1rem;cursor:pointer}summary time{margin-left:auto;color:#8496a9}
.body{padding:0 1rem 1rem;display:grid;gap:1rem}table{border-collapse:collapse;width:100%}th,td{border-top:1px solid #33475a;padding:.25rem .5rem .25rem 0;text-align:left;vertical-align:top;overflow-wrap:anywhere}th{color:#8496a9;width:11rem;font-weight:400}
ol{margin:0;padding-left:1.5rem}small{color:#8496a9}
input,button{font:inherit;color:inherit;background:#1d2a35;border:1px solid #33475a;border-radius:6px;padding:.35rem .7rem}button{cursor:pointer}
.bar{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;margin:1rem 0}
</style>
<main><h1>Visitor history</h1>
<div class="grid">
${card('visitors', all.length)}${card('visits', new Set(events.map(e => e.session)).size)}${card('commands', events.filter(e => e.command).length)}${card('shared scans', all.filter(l => l.some(e => e.scan)).length)}
</div>
<div class="grid">
${chart('Top commands', top(events.map(e => e.command.toLowerCase())))}${chart('Devices', top(all.map(l => device(l[0].browser))))}${chart('Places', top(all.map(l => [l[0].city, l[0].country].filter(Boolean).join(', '))))}
</div>
<div class="bar">
<form method="get" action="/history"><input name="q" value="${escape(query)}" placeholder="Search IP, city, command"> <button>Search</button></form>
<a href="/history">Refresh</a><a href="/history?format=json">Export JSON</a>
<form method="post" action="/history"><label><input type="checkbox" name="confirm" required> sure</label> <button name="action" value="clear">Delete everything</button></form>
</div>
${shown.map(visitor).join('\n') || '<p>No visitors found.</p>'}
<p><small>Grouped by IP address, browser and screen, so identical phones on one Wi-Fi can merge. Showing the latest ${events.length} events. Times are Oman time.</small></p>
</main></html>`;
};
