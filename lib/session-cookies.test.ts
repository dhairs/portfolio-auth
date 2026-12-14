import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildClearSessionCookieOptions,
  buildClearSessionHintCookieOptions,
  buildSessionCookieOptions,
  buildSessionHintCookieOptions,
  SESSION_COOKIE_NAME,
  SESSION_HINT_COOKIE_NAME,
  SESSION_HINT_COOKIE_VALUE,
  SESSION_MAX_AGE_SECONDS,
} from "./session-cookies.ts";

describe("portfolio-auth session and hint cookie lifecycle", () => {
  it("builds matching attributes for __session and portfolio_session_hint in production with domain", () => {
    const env = { isProduction: true, cookieDomain: ".guptadhairya.com" };
    const session = buildSessionCookieOptions("signed-session-token", env);
    const hint = buildSessionHintCookieOptions(env);

    assert.deepEqual(session, {
      name: SESSION_COOKIE_NAME,
      value: "signed-session-token",
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
      domain: ".guptadhairya.com",
    });

    assert.deepEqual(hint, {
      name: SESSION_HINT_COOKIE_NAME,
      value: SESSION_HINT_COOKIE_VALUE,
      httpOnly: false,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
      domain: ".guptadhairya.com",
    });

    // Hint cookie never carries sensitive session data
    assert.equal(hint.value, "1");
    assert.equal(hint.httpOnly, false);
    assert.equal(session.httpOnly, true);
  });

  it("omits domain and sets secure=false in local development", () => {
    const env = { isProduction: false, cookieDomain: "" };
    const session = buildSessionCookieOptions("dev-token", env);
    const hint = buildSessionHintCookieOptions(env);

    assert.equal("domain" in session, false);
    assert.equal("domain" in hint, false);
    assert.equal(session.secure, false);
    assert.equal(hint.secure, false);
  });

  it("clears both __session and portfolio_session_hint with maxAge=0 and matching attributes", () => {
    const env = { isProduction: true, cookieDomain: ".guptadhairya.com" };
    const clearSession = buildClearSessionCookieOptions(env);
    const clearHint = buildClearSessionHintCookieOptions(env);

    assert.deepEqual(clearSession, {
      name: SESSION_COOKIE_NAME,
      value: "",
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
      domain: ".guptadhairya.com",
    });

    assert.deepEqual(clearHint, {
      name: SESSION_HINT_COOKIE_NAME,
      value: "",
      httpOnly: false,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
      domain: ".guptadhairya.com",
    });
  });
});
