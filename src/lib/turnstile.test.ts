import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const verifyTurnstileToken = vi.fn();
vi.mock("server-only", () => ({}));
vi.mock("@edidi-hq/core/security/turnstile", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  verifyTurnstileToken: (...args: unknown[]) => verifyTurnstileToken(...args),
}));

async function load(env: Record<string, string>) {
  for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value);
  vi.resetModules();
  return import("./turnstile");
}

const unconfigured = { TURNSTILE_SECRET_KEY: "", NEXT_PUBLIC_TURNSTILE_SITE_KEY: "" };

beforeEach(() => verifyTurnstileToken.mockReset());
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("verifyTurnstile — the site's policy over core's verifier", () => {
  it("passes core's verdict through when configured", async () => {
    const { verifyTurnstile } = await load({
      TURNSTILE_SECRET_KEY: "secret",
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: "site",
      VERCEL_ENV: "production",
    });
    verifyTurnstileToken.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    expect(await verifyTurnstile("answer", "203.0.113.7")).toEqual({ ok: true });
    expect(await verifyTurnstile("forged")).toEqual({ ok: false });
    expect(verifyTurnstileToken).toHaveBeenCalledWith({
      secret: "secret",
      token: "answer",
      remoteIp: "203.0.113.7",
    });
  });

  it("refuses on a deployment where the check is not configured, and logs why", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    const { verifyTurnstile } = await load({ ...unconfigured, VERCEL_ENV: "production" });
    expect(await verifyTurnstile("answer")).toEqual({ ok: false });
    expect(logged).toHaveBeenCalledTimes(1);
    expect(verifyTurnstileToken).not.toHaveBeenCalled();
  });

  it("skips off Vercel when the check is not configured (local development, tests)", async () => {
    const { verifyTurnstile } = await load({ ...unconfigured, VERCEL_ENV: "" });
    expect(await verifyTurnstile("")).toEqual({ ok: true, skipped: true });
  });
});
