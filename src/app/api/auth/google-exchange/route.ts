import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  getRedirectByRole,
  signAuthToken,
  type AppRole,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const name = String(body.name || "ArtHub Member").trim();
    const requestedRole: AppRole = body.role === "artist" ? "artist" : "user";

    if (!email) {
      return NextResponse.json({ message: "Email is required from OAuth." }, { status: 400 });
    }

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name,
        email,
        role: requestedRole,
        provider: "google",
      });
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
    console.error("Google exchange error:", err);
    return NextResponse.json({ message: "OAuth token exchange failed." }, { status: 500 });
  }
}
