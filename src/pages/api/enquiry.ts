import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { z } from 'zod';
import { clientIp, verifyTurnstile } from '../../lib/turnstile';

const zohoEndpoint = 'https://crm.zoho.com/crm/WebToLeadForm';
const zohoFields = { xnQsjsdp: '879c5d8ceefe237ee721d37315b7d09869e0c38b0d869c3b8ca53e69271d29a2', xmIwtLD: 'f2560ededc3086d9270897dfba7703c22ccf1a88f19ee985242c6f0efd7c05c17accfd587accf4ca84d27ce0a6af032d', actionType: 'TGVhZHM=', returnURL: 'null' };
const requestWindows = new Map<string, { count: number; startedAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

// Cloudflare may run multiple isolates, so this is deliberately best-effort
// defence in depth. Turnstile remains the durable anti-automation control.
function isRateLimited(ip?: string) {
  if (!ip) return false;
  const now = Date.now();
  const current = requestWindows.get(ip);
  if (!current || now - current.startedAt >= RATE_LIMIT_WINDOW_MS) {
    requestWindows.set(ip, { count: 1, startedAt: now });
    return false;
  }
  current.count += 1;
  return current.count > RATE_LIMIT_MAX_REQUESTS;
}
const schema = z.object({
  'Full Name': z.string().trim().min(2).max(120), Email: z.string().trim().email().max(100), Company: z.string().trim().min(1).max(200), Mobile: z.string().trim().regex(/^[0-9+() -]{7,30}$/), City: z.string().trim().max(100).optional().default(''), Description: z.string().trim().max(5000).optional().default(''), zc_gad: z.string().trim().max(200).optional().default(''), service: z.literal('smarturl').optional(), 'cf-turnstile-response': z.string().min(1), aG9uZXlwb3Q: z.string().max(0).optional().default(''),
});
const json = (message: string, status: number) => Response.json({ ok: false, message }, { status, headers: { 'cache-control': 'no-store' } });

export const POST: APIRoute = async ({ request }) => {
  const ip = clientIp(request);
  if (isRateLimited(ip)) return json('Too many attempts. Please wait a minute and try again.', 429);
  const parsed = schema.safeParse(Object.fromEntries(await request.formData()));
  if (!parsed.success) return json('Please complete the required fields and spam check.', 400);
  if (parsed.data.aG9uZXlwb3Q) return json('We could not accept this enquiry.', 400);
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret) return json('Spam protection is not configured. Please call us while we fix this.', 503);
  let verification;
  try { verification = await verifyTurnstile(parsed.data['cf-turnstile-response'], secret, ip); }
  catch { return json('We could not verify the spam check. Please try again.', 503); }
  if (!verification.success) return json('The spam check expired or could not be verified. Please try again.', 400);
  const lead = new URLSearchParams(zohoFields);
  const [firstName, ...remainingName] = parsed.data['Full Name'].split(/\s+/);
  lead.set('First Name', firstName);
  lead.set('Last Name', remainingName.join(' ') || firstName);
  for (const name of ['Email', 'Company', 'Mobile', 'City', 'Description', 'zc_gad', 'service'] as const) {
    const value = parsed.data[name]; if (value) lead.set(name, value);
  }
  try {
    const response = await fetch(zohoEndpoint, { method: 'POST', body: lead, headers: { 'content-type': 'application/x-www-form-urlencoded' }, redirect: 'manual' });
    if (!response.ok && (response.status < 300 || response.status > 399)) return json('We could not accept your enquiry right now. Please try again.', 502);
  } catch { return json('We could not accept your enquiry right now. Please try again.', 502); }
  return Response.json({ ok: true, redirect: '/thank-you/' }, { headers: { 'cache-control': 'no-store' } });
};
