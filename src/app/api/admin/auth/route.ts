import { NextResponse } from "next/server";
import {
  createSessionToken,
  getSessionCookieOptions,
  isAdminAuthConfigured,
  isAdminAuthenticated,
  SESSION_COOKIE_NAME,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export async function GET() {
  const configured = isAdminAuthConfigured();
  const authenticated = configured ? await isAdminAuthenticated() : false;
  return NextResponse.json({ configured, authenticated });
}

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "ADMIN_PASSWORD is not configured on this server. Add it in Vercel Project Settings → Environment Variables.",
      },
      { status: 503 }
    );
  }

  let body: { password?: unknown };
  try {
    body = (await request.json()) as { password?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyAdminPassword(password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const token = createSessionToken();
  if (!token) {
    return NextResponse.json(
      { error: "Unable to create session token." },
      { status: 500 }
    );
  }

  const cookieOpts = getSessionCookieOptions(request);
  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(cookieOpts.name, token, cookieOpts);
  return response;
}

export async function DELETE(request: Request) {
  const cookieOpts = getSessionCookieOptions(request);
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: cookieOpts.secure,
    path: "/",
    maxAge: 0,
  });
  return response;
}
