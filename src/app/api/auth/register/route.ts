import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  hashPassword,
  signAuthToken,
  type AppRole,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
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

    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json({ message: "Email is already registered." }, { status: 409 });
    }

    const user = await User.create({
      name,
      email,
      passwordHash: hashPassword(password),
      role: requestedRole,
      provider: "credentials",
    });

    const token = signAuthToken({
      sub: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    });

    const res = NextResponse.json(
      {
        token,
        redirectTo: "/",
        user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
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
