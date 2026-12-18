"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"user" | "artist">("user");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, role, password, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Registration failed.");
        return;
      }
      window.dispatchEvent(new Event("arthub-auth-change"));
      router.push(data.redirectTo || "/");
      router.refresh();
    } catch {
      setError("Could not reach server. Check if backend is running on :5000.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setError("");
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  return (
    <main className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-[#e2eaeb]/40">
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#54626f]/15 p-8 shadow-sm">
        <h1 className="text-3xl font-serif text-[#54626f]">Join ArtHub</h1>
        <p className="text-sm text-[#54626f]/75 mt-1">
          Create a buyer or artist account.
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-[#54626f] mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jannatul Ferdous Oni"
              className="w-full rounded-xl border border-[#54626f]/25 px-3.5 py-2.5 text-sm outline-none focus:border-[#54626f]"
            />
          </div>

          <div>
            <label className="block text-sm text-[#54626f] mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#54626f]/25 px-3.5 py-2.5 text-sm outline-none focus:border-[#54626f]"
            />
          </div>

          <div>
            <label className="block text-sm text-[#54626f] mb-1">Account Role</label>
            <div className="grid grid-cols-2 gap-2">
              {(["user", "artist"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`rounded-xl py-2 text-sm border transition ${
                    role === r
                      ? "bg-[#54626f] text-white border-[#54626f]"
                      : "bg-white text-[#54626f] border-[#54626f]/25"
                  }`}
                >
                  {r === "user" ? "User (Buyer)" : "Artist"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-[#54626f] mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full rounded-xl border border-[#54626f]/25 px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-[#54626f]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#54626f]/70"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm text-[#54626f] mb-1">Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat password"
                className="w-full rounded-xl border border-[#54626f]/25 px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-[#54626f]"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#54626f]/70"
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#54626f] text-white py-2.5 text-sm font-medium hover:opacity-95 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <button
          type="button"
          onClick={handleGoogleRegister}
          className="mt-3 w-full rounded-xl border border-[#54626f]/25 py-2.5 text-sm text-[#54626f] hover:bg-[#e2eaeb]/50"
        >
          Continue with Google (BetterAuth)
        </button>

        <p className="mt-6 text-center text-sm text-[#54626f]/80">
          Already have an account?{" "}
          <Link href="/login" className="underline font-medium text-[#54626f]">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
