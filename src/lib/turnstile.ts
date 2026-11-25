export interface TurnstileVerification {
  success: boolean;
  hostname?: string;
  'error-codes'?: string[];
}

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export async function verifyTurnstile(token: string, secret: string, remoteip?: string): Promise<TurnstileVerification> {
  const body = new URLSearchParams({ secret, response: token });
  if (remoteip) body.set('remoteip', remoteip);
  const response = await fetch(VERIFY_URL, { method: 'POST', body, headers: { 'content-type': 'application/x-www-form-urlencoded' } });
  if (!response.ok) return { success: false };
  return response.json() as Promise<TurnstileVerification>;
}

export function clientIp(request: Request) {
  return request.headers.get('CF-Connecting-IP') || request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim();
}
