import { NextRequest, NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  hashPassword,
  signAuthToken,
  type AppRole,
} from "@/lib/auth";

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
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const confirmPassword = String(body.confirmPassword || "");
    const requestedRole: AppRole = body.role === "artist" ? "artist" : "user";

    if (!name || !email || !password || !confirmPassword) {
      return NextResponse.json({ message: "All fields are required." }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json(
        { message: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }
    if (password !== confirmPassword) {
      return NextResponse.json({ message: "Passwords do not match." }, { status: 400 });
    }
    if (usersByEmail.has(email)) {
      return NextResponse.json({ message: "Email is already registered." }, { status: 409 });
    }

    const user = {
      id: crypto.randomUUID(),
      name,
      email,
      role: requestedRole,
      passwordHash: hashPassword(password),
    };
    usersByEmail.set(email, user);

    const token = signAuthToken({
      sub: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    const res = NextResponse.json(
      {
        token,
        redirectTo: "/",
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      },
      { status: 201 }
    );
    res.cookies.set(AUTH_COOKIE_NAME, token, authCookieOptions);
    return res;
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ message: "Registration failed." }, { status: 500 });
  }
}
