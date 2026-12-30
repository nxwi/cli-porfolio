// Records visits and commands in a SQLite Durable Object (included in the free
// plan). Read them at /history using the HISTORY_KEY secret as the password.
import { DurableObject } from 'cloudflare:workers';
import { historyPage } from './history-page.js';

const columns = ['time', 'kind', 'command', 'session', 'ip', 'country', 'region', 'city',
  'timezone', 'network', 'screen', 'language', 'referrer', 'browser', 'scan'];

export class History extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec(
      `CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY, ${columns.map(c => `${c} TEXT`).join(', ')})`
    );
    // Tables made before shared scans existed need the extra column
    const existing = ctx.storage.sql.exec('PRAGMA table_info(events)').toArray().map(c => c.name);
    if (!existing.includes('scan')) ctx.storage.sql.exec("ALTER TABLE events ADD COLUMN scan TEXT DEFAULT ''");
  }

  add(event) {
    this.ctx.storage.sql.exec(
      `INSERT INTO events (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`,
      ...columns.map(c => event[c] ?? '')
    );
  }

  latest() {
    return this.ctx.storage.sql
      .exec(`SELECT ${columns.map(c => `COALESCE(${c}, '') AS ${c}`).join(', ')} FROM events ORDER BY id DESC LIMIT 5000`)
      .toArray();
  }

  remove(key) {
    const [ip, ...rest] = key.split('|');
    const screen = rest.pop();
    this.ctx.storage.sql.exec('DELETE FROM events WHERE ip = ? AND browser = ? AND screen = ?', ip, rest.join('|'), screen);
  }

  clear() {
    this.ctx.storage.sql.exec('DELETE FROM events');
  }
}

const history = env => env.HISTORY.get(env.HISTORY.idFromName('main'));

const clean = (value, max = 300) => (typeof value === 'string' ? value.slice(0, max) : '');

// A scan the visitor chose to share: a flat list of short label and value pairs
const sharedScan = scan =>
  scan && typeof scan === 'object'
    ? JSON.stringify(Object.fromEntries(Object.entries(scan).slice(0, 40).map(([k, v]) => [clean(k, 40), clean(v, 300)])))
    : '';

async function record(request, env) {
  if (Number(request.headers.get('Content-Length')) > 16000) return new Response(null, { status: 413 });

  let data;
  try {
    data = JSON.parse((await request.text()));
  } catch {
    return new Response(null, { status: 400 });
  }

  const cf = request.cf ?? {};
  await history(env).add({
    time: new Date().toISOString(),
    kind: ['visit', 'typed', 'tap', 'shared'].includes(data?.kind) ? data.kind : 'typed',
    scan: data?.kind === 'shared' ? sharedScan(data.scan) : '',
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

  const headers = { 'Cache-Control': 'no-store' };

  if (request.method === 'POST') {
    // The browser sends the password by itself, so refuse forms from other sites
    if (request.headers.get('Origin') !== url.origin) return new Response(null, { status: 403 });
    const form = await request.formData();
    if (form.get('action') === 'delete') await history(env).remove(String(form.get('key')));
    if (form.get('action') === 'clear' && form.get('confirm')) await history(env).clear();
    return new Response(null, { status: 303, headers: { Location: '/history' } });
  }

  const events = await history(env).latest();
  if (url.searchParams.get('format') === 'json') {
    return Response.json(events, {
      headers: { ...headers, 'Content-Disposition': 'attachment; filename="history.json"' },
    });
  }

  return new Response(historyPage(events, url.searchParams.get('q') ?? ''), {
    headers: {
      ...headers,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'",
      'Referrer-Policy': 'same-origin',
    },
  });
}

// Compares two strings without revealing by how much, or how fast, they differ
function timingSafeEqual(a, b) {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

// Only this function ever sees EVENT_DEMO_KEY; the page the browser gets back
// says just true or false, so the secret cannot be read from the response,
// the bundle, or the repo.
async function servePage(request, env, url) {
  const response = await env.ASSETS.fetch(request);
  const token = url.searchParams.get('demo');
  if (!env.EVENT_DEMO_KEY || !token || !timingSafeEqual(token, env.EVENT_DEMO_KEY)) return response;
  if (!response.headers.get('content-type')?.includes('text/html')) return response;

  const html = (await response.text()).replace('<!--EVENT_DEMO-->', '<script>window.__EVENT_DEMO__=true</script>');
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', 'no-store');
  return new Response(html, { status: response.status, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/history') return show(request, env, url);
    if (url.pathname === '/' || url.pathname === '/index.html') return servePage(request, env, url);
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
