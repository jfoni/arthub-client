"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const handleGoogleAuth = async () => {
  await authClient.signIn.social({
    provider: "google",
    callbackURL: "/",
  });
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Invalid credentials.");
        return;
      }
      window.dispatchEvent(new Event("arthub-auth-change"));
      router.push(data.redirectTo || "/");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/google-exchange", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email || "collector@gmail.com",
          name: "Google Member",
          role: "user",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Google login failed.");
        return;
      }
      window.dispatchEvent(new Event("arthub-auth-change"));
      router.push(data.redirectTo || "/");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center px-5 py-12">
      <div className="w-full rounded-3xl border border-[#C8D6D9] bg-[#F3F7F8] p-7 shadow-sm dark:border-[#273640] dark:bg-[#172128]">
        <h1 className="font-serif text-3xl font-semibold text-[#1C262D] dark:text-[#E8EFF1]">
          Welcome Back
        </h1>
        <p className="mt-1.5 text-sm text-[#54626F] dark:text-[#9FB0BA]">
          Sign in to access your ArtHub dashboard.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-xl border border-[#C8D6D9] bg-white px-4 py-2.5 text-sm dark:border-[#273640] dark:bg-[#0D1317]"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-xl border border-[#C8D6D9] bg-white px-4 py-2.5 pr-11 text-sm dark:border-[#273640] dark:bg-[#0D1317]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#54626F] hover:text-[#1C262D] dark:text-[#9FB0BA] dark:hover:text-white"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {error && <p className="text-sm text-rose-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#54626F] py-3 text-sm font-medium text-white transition hover:bg-[#414D58] disabled:opacity-60 dark:bg-[#E2EAEB] dark:text-[#0D1317]"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="mt-3 w-full rounded-full border border-[#C8D6D9] bg-white py-2.5 text-sm font-medium text-[#1C262D] transition hover:bg-[#E2EAEB]/60 dark:border-[#273640] dark:bg-[#0D1317] dark:text-[#E8EFF1]"
        >
          Continue with Google (BetterAuth)
        </button>

        <p className="mt-5 text-center text-sm text-[#54626F] dark:text-[#9FB0BA]">
          New to ArtHub?{" "}
          <Link href="/register" className="font-medium text-[#1C262D] underline dark:text-white">
            Create account
          </Link>
        </p>
      </div>
    </main>
  );
}
