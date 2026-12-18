"use client";

import React, { useState, useEffect, useCallback } from "react";
import Navbar, { NavbarUser } from "./Navbar";
import { apiFetch } from "@/lib/api";
export default function NavbarWrapper() {
  const [user, setUser] = useState<NavbarUser | null>(null);

  const loadSession = useCallback(async () => {
    try {
      const res = await apiFetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) {
        setUser(null);
        return;
      }
      const data = await res.json();
      setUser(data.user ?? null);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    loadSession();
    const onAuthChange = () => loadSession();
    window.addEventListener("arthub-auth-change", onAuthChange);
    return () => window.removeEventListener("arthub-auth-change", onAuthChange);
  }, [loadSession]);

  const handleLogout = async () => {
    setUser(null);
    await apiFetch("/api/auth/logout", { method: "POST" });
    window.dispatchEvent(new Event("arthub-auth-change"));
  };

  return <Navbar user={user} onLogout={handleLogout} />;
}
