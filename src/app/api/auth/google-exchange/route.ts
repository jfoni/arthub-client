import { NextRequest, NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  getRedirectByRole,
  signAuthToken,
  type AppRole,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const name = String(body.name || "ArtHub Member").trim();
    const role: AppRole = body.role === "artist" ? "artist" : "user";

    if (!email) {
      return NextResponse.json({ message: "Email is required from OAuth." }, { status: 400 });
    }

    const token = signAuthToken({
      sub: crypto.randomUUID(),
      name,
      email,
      role,
    });

    const res = NextResponse.json({
      token,
      redirectTo: getRedirectByRole(role),
      user: { name, email, role },
    });
    res.cookies.set(AUTH_COOKIE_NAME, token, authCookieOptions);
    return res;
  } catch {
    return NextResponse.json({ message: "OAuth token exchange failed." }, { status: 500 });
  }
}
