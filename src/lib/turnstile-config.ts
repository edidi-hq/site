/**
 * The Cloudflare Turnstile facts the browser widget and the server check
 * share. Client-safe: the site key is a public (NEXT_PUBLIC_) value, inlined
 * identically into the server and client bundles. The field name and script
 * address are core's (`security/turnstile`), shared with the app.
 */
export { TURNSTILE_RESPONSE_FIELD, TURNSTILE_SCRIPT_URL } from "@edidi-hq/core/security/turnstile";

/** The widget's site key; undefined when the bot check is not configured. */
export const TURNSTILE_SITE_KEY: string | undefined =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined;
