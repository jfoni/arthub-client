import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  getRedirectByRole,
  signAuthToken,
  verifyPassword,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    const user = await User.findOne({ email });
    if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    }

    const token = signAuthToken({
      sub: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    });

    const res = NextResponse.json({
      token,
      redirectTo: getRedirectByRole(user.role),
      user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
    });
    res.cookies.set(AUTH_COOKIE_NAME, token, authCookieOptions);
    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ message: "Login failed." }, { status: 500 });
  }
}
