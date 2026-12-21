const success = "You're on the list. See you soon!";

function response(request, message, status = 200) {
  if (request.headers.get('Accept')?.includes('application/json')) {
    return Response.json({ message }, { status });
  }
  return new Response(message, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/subscribe') return env.ASSETS.fetch(request);

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
    }
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) return response(request, 'Invalid origin.', 403);

    try {
      const data = await request.formData();
      const email = String(data.get('email') ?? '').trim().toLowerCase();
      if (data.get('website')) return response(request, success);
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return response(request, 'Please enter a valid email address.', 400);
      }
      await env.DB.prepare('INSERT INTO subscribers (email) VALUES (?) ON CONFLICT(email) DO NOTHING').bind(email).run();
      return response(request, success);
    } catch {
      return response(request, 'Something went wrong. Please try again.', 503);
    }
  }
};
