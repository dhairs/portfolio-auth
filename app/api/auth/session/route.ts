import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAdminAuth } from "@/lib/firebase-admin";
import {
  buildClearSessionCookieOptions,
  buildClearSessionHintCookieOptions,
  buildSessionCookieOptions,
  buildSessionHintCookieOptions,
  SESSION_MAX_AGE_SECONDS,
} from "@/lib/session-cookies";

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  try {
    const { idToken } = await request.json();

    if (!idToken) {
      return NextResponse.json({ error: "Missing ID token" }, { status: 400 });
    }

    // Set session expiration to 5 days
    const expiresIn = SESSION_MAX_AGE_SECONDS * 1000;

    // Create the session cookie
    const adminAuth = getAdminAuth();
    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn,
    });

    // Set the HttpOnly session cookie and non-HttpOnly session hint cookie
    cookieStore.set(buildSessionCookieOptions(sessionCookie));
    cookieStore.set(buildSessionHintCookieOptions());

    return NextResponse.json({ status: "success" });
  } catch (error: unknown) {
    console.error("Session creation error:", error);
    return NextResponse.json(
      { error: "Unauthorized session creation" },
      { status: 401 }
    );
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  try {
    cookieStore.set(buildClearSessionCookieOptions());
    cookieStore.set(buildClearSessionHintCookieOptions());

    return NextResponse.json({ status: "success" });
  } catch (error: unknown) {
    console.error("Session deletion error:", error);
    return NextResponse.json(
      { error: "Failed to delete session" },
      { status: 500 }
    );
  }
}
