import "server-only";
import { verifyTurnstileToken } from "@edidi-hq/core/security/turnstile";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile-config";

/**
 * Server-side Cloudflare Turnstile verification for the public forms. The
 * protocol (the call to Cloudflare, its timeout, what counts as a pass) is
 * core's `security/turnstile`, shared with the app; this file is the site's
 * policy over it:
 *
 *   - Configured (both TURNSTILE_SECRET_KEY and NEXT_PUBLIC_TURNSTILE_SITE_KEY):
 *     a missing, rejected or unverifiable answer is refused.
 *   - Not configured on a deployment (`VERCEL_ENV` set): refused, and logged.
 *     A lost setting must not quietly switch the check off.
 *   - Not configured off Vercel (local development, tests): `skipped: true`.
 *
 * This repository is PUBLIC. Why the check behaves as it does is abuse-defence
 * detail and lives in `guides/security-posture.md`, which is gitignored. Read
 * that before changing this file.
 */

interface TurnstileResult {
  ok: boolean;
  /** True when verification was skipped because the check is not configured locally. */
  skipped?: boolean;
}

export async function verifyTurnstile(
  token: string,
  remoteIp?: string,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (!secret || !TURNSTILE_SITE_KEY) {
    if (!process.env.VERCEL_ENV?.trim()) return { ok: true, skipped: true };
    console.error(
      "[turnstile] Not fully configured (need both TURNSTILE_SECRET_KEY and NEXT_PUBLIC_TURNSTILE_SITE_KEY) — every protected form is refused until both are set.",
    );
    return { ok: false };
  }
  return { ok: await verifyTurnstileToken({ secret, token, remoteIp }) };
}
