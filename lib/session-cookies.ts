export const SESSION_COOKIE_NAME = "__session";
export const SESSION_HINT_COOKIE_NAME = "portfolio_session_hint";
export const SESSION_HINT_COOKIE_VALUE = "1";
export const SESSION_MAX_AGE_SECONDS = 5 * 24 * 60 * 60; // 5 days in seconds

export interface SessionCookieOptions {
  name: string;
  value: string;
  httpOnly: boolean;
  secure: boolean;
  sameSite: "lax";
  path: string;
  maxAge: number;
  domain?: string;
}

interface CookieEnvOptions {
  isProduction?: boolean;
  cookieDomain?: string;
}

function resolveEnv(env?: CookieEnvOptions) {
  const isProduction = env?.isProduction ?? process.env.NODE_ENV === "production";
  const cookieDomain = env?.cookieDomain ?? process.env.COOKIE_DOMAIN;
  return { isProduction, cookieDomain };
}

export function buildSessionCookieOptions(
  sessionCookie: string,
  env?: CookieEnvOptions
): SessionCookieOptions {
  const { isProduction, cookieDomain } = resolveEnv(env);
  const options: SessionCookieOptions = {
    name: SESSION_COOKIE_NAME,
    value: sessionCookie,
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
  if (cookieDomain) {
    options.domain = cookieDomain;
  }
  return options;
}

export function buildSessionHintCookieOptions(
  env?: CookieEnvOptions
): SessionCookieOptions {
  const { isProduction, cookieDomain } = resolveEnv(env);
  const options: SessionCookieOptions = {
    name: SESSION_HINT_COOKIE_NAME,
    value: SESSION_HINT_COOKIE_VALUE,
    httpOnly: false,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
  if (cookieDomain) {
    options.domain = cookieDomain;
  }
  return options;
}

export function buildClearSessionCookieOptions(
  env?: CookieEnvOptions
): SessionCookieOptions {
  const { isProduction, cookieDomain } = resolveEnv(env);
  const options: SessionCookieOptions = {
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  };
  if (cookieDomain) {
    options.domain = cookieDomain;
  }
  return options;
}

export function buildClearSessionHintCookieOptions(
  env?: CookieEnvOptions
): SessionCookieOptions {
  const { isProduction, cookieDomain } = resolveEnv(env);
  const options: SessionCookieOptions = {
    name: SESSION_HINT_COOKIE_NAME,
    value: "",
    httpOnly: false,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  };
  if (cookieDomain) {
    options.domain = cookieDomain;
  }
  return options;
}
