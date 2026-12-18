import { NextRequest, NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  getRedirectByRole,
  signAuthToken,
  verifyPassword,
  type AppRole,
} from "@/lib/auth";

// Replace with Mongoose User lookup
declare global {
  // eslint-disable-next-line no-var
  var __arthubUsers:
    | Map<
        string,
        { id: string; name: string; email: string; role: AppRole; passwordHash?: string }
      >
    | undefined;
}

const usersByEmail = globalThis.__arthubUsers ?? new Map();
globalThis.__arthubUsers = usersByEmail;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    const user = usersByEmail.get(email);
    if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    }

    const token = signAuthToken({
      sub: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    const res = NextResponse.json({
      token,
      redirectTo: getRedirectByRole(user.role),
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
    res.cookies.set(AUTH_COOKIE_NAME, token, authCookieOptions);
    return res;
  } catch {
    return NextResponse.json({ message: "Login failed." }, { status: 500 });
  }
}
