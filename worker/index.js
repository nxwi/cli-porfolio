// Records the commands visitors type. Read them in the Cloudflare dashboard under
// Workers & Pages > cli-porfolio > Observability.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/log') return env.ASSETS.fetch(request);

    if (request.method !== 'POST' || request.headers.get('Origin') !== url.origin) {
      return new Response(null, { status: 403 });
    }
    if (Number(request.headers.get('Content-Length')) > 1000) {
      return new Response(null, { status: 413 });
    }

    // Hide anything that looks like an email address or phone number.
    const command = (await request.text())
      .slice(0, 200)
      .replace(/\S+@\S+/g, '[email]')
      .replace(/\+?\d[\d\s-]{5,}\d/g, '[number]');

    if (command) console.log({ command, country: request.cf?.country });
    return new Response(null, { status: 204 });
  },
};
