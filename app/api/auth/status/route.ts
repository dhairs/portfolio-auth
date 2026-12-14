import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAdminAuth } from "@/lib/firebase-admin";
import {
  buildClearSessionCookieOptions,
  buildClearSessionHintCookieOptions,
} from "@/lib/session-cookies";

export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("__session")?.value;

  if (!sessionCookie) {
    return NextResponse.json({ isAuthenticated: false, user: null });
  }

  try {
    // Verify session cookie, check if revoked
    const adminAuth = getAdminAuth();
    const decodedClaims = await adminAuth.verifySessionCookie(sessionCookie, true);

    return NextResponse.json({
      isAuthenticated: true,
      user: {
        uid: decodedClaims.uid,
        email: decodedClaims.email || null,
        name: decodedClaims.name || null,
        picture: decodedClaims.picture || null,
      },
    });
  } catch (error) {
    console.error("Session verification failed:", error);
    
    // Clean up invalid cookie if verification failed
    try {
      cookieStore.set(buildClearSessionCookieOptions());
      cookieStore.set(buildClearSessionHintCookieOptions());
    } catch (cookieError) {
      console.error("Failed to clear invalid cookie:", cookieError);
    }

    return NextResponse.json({ isAuthenticated: false, user: null });
  }
}
