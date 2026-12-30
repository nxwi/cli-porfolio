// Records visits and commands in a SQLite Durable Object (included in the free
// plan). Read them at /history using the HISTORY_KEY secret as the password.
import { DurableObject } from 'cloudflare:workers';

const columns = ['time', 'kind', 'command', 'session', 'ip', 'country', 'region', 'city',
  'timezone', 'network', 'screen', 'language', 'referrer', 'browser'];

export class History extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec(
      `CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY, ${columns.map(c => `${c} TEXT`).join(', ')})`
    );
  }

  add(event) {
    this.ctx.storage.sql.exec(
      `INSERT INTO events (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`,
      ...columns.map(c => event[c] ?? '')
    );
  }

  page(number) {
    return this.ctx.storage.sql
      .exec(`SELECT ${columns.join(', ')} FROM events ORDER BY id DESC LIMIT 500 OFFSET ?`, (number - 1) * 500)
      .toArray();
  }
}

const history = env => env.HISTORY.get(env.HISTORY.idFromName('main'));

const clean = (value, max = 300) => (typeof value === 'string' ? value.slice(0, max) : '');

const escape = value => String(value).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

async function record(request, env) {
  if (Number(request.headers.get('Content-Length')) > 2000) return new Response(null, { status: 413 });

  let data;
  try {
    data = JSON.parse((await request.text()).slice(0, 2000));
  } catch {
    return new Response(null, { status: 400 });
  }

  const cf = request.cf ?? {};
  await history(env).add({
    time: new Date().toISOString(),
    kind: ['visit', 'typed', 'tap'].includes(data?.kind) ? data.kind : 'typed',
    // Hide anything that looks like an email address or phone number
    command: clean(data?.command, 200)
      .replace(/\S+@\S+/g, '[email]')
      .replace(/\+?\d[\d\s-]{5,}\d/g, '[number]'),
    session: clean(data?.session, 40),
    screen: clean(data?.screen, 20),
    referrer: clean(data?.referrer),
    ip: request.headers.get('CF-Connecting-IP') ?? '',
    country: cf.country,
    region: cf.region,
    city: cf.city,
    timezone: cf.timezone,
    network: cf.asOrganization,
    language: clean(request.headers.get('Accept-Language'), 100),
    browser: clean(request.headers.get('User-Agent')),
  });
  return new Response(null, { status: 204 });
}

async function show(request, env, url) {
  // Without the secret the page does not exist
  if (!env.HISTORY_KEY) return new Response('Set the HISTORY_KEY secret first.', { status: 404 });

  const sent = request.headers.get('Authorization') ?? '';
  let password = '';
  try {
    password = atob(sent.replace(/^Basic /, '')).split(':').slice(1).join(':');
  } catch {
    // not valid base64
  }
  if (password !== env.HISTORY_KEY) {
    return new Response('Password needed', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="history"' },
    });
  }

  const page = Math.max(1, parseInt(url.searchParams.get('page'), 10) || 1);
  const rows = await history(env).page(page);
  const html = `<!DOCTYPE html><meta charset="utf-8"><title>History</title>
<style>body{font:13px monospace}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px;text-align:left;vertical-align:top}</style>
<p>Page ${page}, newest first. <a href="/history?page=${page + 1}">Older</a></p>
<table><tr>${columns.map(c => `<th>${c}</th>`).join('')}</tr>
${rows.map(row => `<tr>${columns.map(c => `<td>${escape(row[c])}</td>`).join('')}</tr>`).join('\n')}
</table>`;

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/history') return show(request, env, url);
    // Tells the visitor their own network details for the scan command; saves nothing
    if (url.pathname === '/me') {
      const cf = request.cf ?? {};
      return Response.json(
        {
          ip: request.headers.get('CF-Connecting-IP'),
          city: cf.city,
          region: cf.region,
          country: cf.country,
          network: cf.asOrganization,
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }
    if (url.pathname !== '/log') return env.ASSETS.fetch(request);

    if (request.method !== 'POST' || request.headers.get('Origin') !== url.origin) {
      return new Response(null, { status: 403 });
    }
    return record(request, env);
  },
};
