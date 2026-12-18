"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ChevronDown, LogOut, LayoutDashboard, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

export type UserRole = "user" | "artist" | "admin";

export interface NavbarUser {
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface NavbarProps {
  user: NavbarUser | null;
  onLogout: () => void;
}

const DASHBOARD_ROUTES: Record<UserRole, { label: string; href: string }> = {
  user: { label: "Collector Dashboard", href: "/dashboard/user" },
  artist: { label: "Artist Studio", href: "/dashboard/artist" },
  admin: { label: "Admin Console", href: "/dashboard/admin" },
};

function BrandMark() {
  return (
    <span className="flex items-center gap-3 whitespace-nowrap">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#54626F]/25 bg-[#E2EAEB] text-[#54626F] shadow-2xs dark:border-[#9FB0BA]/25 dark:bg-[#172128] dark:text-[#E2EAEB]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8.5 16L12 8.5L15.5 16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="13.5" r="1.25" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-semibold tracking-tight text-[#1C262D] dark:text-[#E8EFF1]">
          ArtHub
        </span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#54626F] dark:text-[#9FB0BA]">
          Atelier
        </span>
      </span>
    </span>
  );
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const rawPathname = usePathname() || "/";
  const pathname = rawPathname === "" ? "/" : rawPathname;
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dashOpen, setDashOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDashOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDashOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenus = () => {
    setDashOpen(false);
    setMobileOpen(false);
  };

  const isActive = (href: string) => {
    if (!mounted) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogoutClick = () => {
    closeMenus();
    onLogout();
    router.push("/login");
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Browse Artworks", href: "/artworks" },
  ];

  const dashboardItems = user
    ? (Object.entries(DASHBOARD_ROUTES) as [UserRole, { label: string; href: string }][]).filter(
        ([role]) => role === user.role || user.role === "admin"
      )
    : [];

  return (
    <header className="sticky top-0 z-50 border-b border-[#C8D6D9]/80 bg-[#F3F7F8]/85 backdrop-blur-xl dark:border-[#273640]/80 dark:bg-[#0D1317]/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        <Link href="/" onClick={closeMenus} aria-label="ArtHub Home">
          <BrandMark />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2 rounded-full border border-[#C8D6D9]/90 bg-[#E2EAEB]/65 p-1.5 dark:border-[#273640] dark:bg-[#172128]/80 md:flex"
        >
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenus}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-[#54626F] text-white shadow-2xs dark:bg-[#E2EAEB] dark:text-[#0D1317]"
                    : "text-[#54626F] hover:text-[#1C262D] dark:text-[#9FB0BA] dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {user && (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDashOpen((prev) => !prev)}
                aria-expanded={dashOpen}
                aria-haspopup="menu"
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  mounted && pathname.startsWith("/dashboard")
                    ? "bg-[#54626F] text-white dark:bg-[#E2EAEB] dark:text-[#0D1317]"
                    : "text-[#54626F] hover:text-[#1C262D] dark:text-[#9FB0BA] dark:hover:text-white"
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${dashOpen ? "rotate-180" : ""}`}
                />
              </button>

              {dashOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-3 w-64 rounded-2xl border border-[#C8D6D9] bg-[#F3F7F8] p-2 shadow-xl dark:border-[#273640] dark:bg-[#172128]"
                >
                  <div className="border-b border-[#C8D6D9]/70 px-3.5 py-2.5 dark:border-[#273640]">
                    <p className="truncate text-sm font-medium text-[#1C262D] dark:text-[#E8EFF1]">
                      {user.name}
                    </p>
                    <p className="truncate text-xs capitalize text-[#54626F] dark:text-[#9FB0BA]">
                      {user.role}
                    </p>
                  </div>

                  <div className="mt-1.5 space-y-1">
                    {dashboardItems.map(([role, item]) => {
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={role}
                          role="menuitem"
                          href={item.href}
                          onClick={closeMenus}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                            active
                              ? "bg-[#54626F] text-white dark:bg-[#E2EAEB] dark:text-[#0D1317]"
                              : "text-[#1C262D] hover:bg-[#E2EAEB] dark:text-[#E8EFF1] dark:hover:bg-[#22313B]"
                          }`}
                        >
                          <span>{item.label}</span>
                          {role === user.role && (
                            <span className="text-[11px] uppercase tracking-wider opacity-75">
                              Primary
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {mounted ? (
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8D6D9] bg-[#E2EAEB]/70 text-[#54626F] transition hover:border-[#54626F] hover:text-[#1C262D] dark:border-[#273640] dark:bg-[#172128] dark:text-[#E2EAEB]"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          ) : (
            <span className="h-10 w-10 rounded-full border border-[#C8D6D9]/60 bg-[#E2EAEB]/40 dark:border-[#273640] dark:bg-[#172128]/40" />
          )}

          {user ? (
            <button
              type="button"
              onClick={handleLogoutClick}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#54626F]/40 bg-[#E2EAEB]/70 px-5 py-2.5 text-sm font-medium text-[#1C262D] transition hover:bg-[#E2EAEB] dark:border-[#9FB0BA]/30 dark:bg-[#172128] dark:text-[#E8EFF1]"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                onClick={closeMenus}
                aria-current={isActive("/login") ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition ${
                  isActive("/login")
                    ? "bg-[#E2EAEB] text-[#1C262D] dark:bg-[#22313B] dark:text-white"
                    : "text-[#54626F] hover:bg-[#E2EAEB]/70 hover:text-[#1C262D] dark:text-[#9FB0BA] dark:hover:bg-[#172128] dark:hover:text-white"
                }`}
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={closeMenus}
                aria-current={isActive("/register") ? "page" : undefined}
                className="whitespace-nowrap rounded-full bg-[#54626F] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#414D58] dark:bg-[#E2EAEB] dark:text-[#0D1317] dark:hover:bg-white"
              >
                Join ArtHub
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {mounted ? (
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8D6D9] bg-[#E2EAEB]/70 text-[#54626F] dark:border-[#273640] dark:bg-[#172128] dark:text-[#E2EAEB]"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          ) : (
            <span className="h-10 w-10 rounded-full border border-[#C8D6D9]/60 bg-[#E2EAEB]/40 dark:border-[#273640] dark:bg-[#172128]/40" />
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8D6D9] bg-[#E2EAEB]/60 text-[#1C262D] dark:border-[#273640] dark:bg-[#172128] dark:text-[#E8EFF1]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#C8D6D9] bg-[#F3F7F8] px-5 py-4 dark:border-[#273640] dark:bg-[#0D1317] md:hidden">
          <div className="flex flex-col space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenus}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-[#54626F] text-white dark:bg-[#E2EAEB] dark:text-[#0D1317]"
                    : "text-[#54626F] hover:bg-[#E2EAEB]/70 dark:text-[#9FB0BA]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {user &&
              dashboardItems.map(([role, item]) => (
                <Link
                  key={role}
                  href={item.href}
                  onClick={closeMenus}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive(item.href)
                      ? "bg-[#54626F] text-white dark:bg-[#E2EAEB] dark:text-[#0D1317]"
                      : "text-[#54626F] hover:bg-[#E2EAEB]/70 dark:text-[#9FB0BA]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

            <div className="mt-2 border-t border-[#C8D6D9] pt-3 dark:border-[#273640]">
              {user ? (
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#54626F]/40 py-2.5 text-sm font-medium text-[#1C262D] dark:text-[#E8EFF1]"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              ) : (
                <div className="flex gap-2.5">
                  <Link
                    href="/login"
                    onClick={closeMenus}
                    className={`flex-1 whitespace-nowrap rounded-xl border py-2.5 text-center text-sm font-medium ${
                      isActive("/login")
                        ? "border-[#54626F] bg-[#54626F] text-white dark:border-[#E2EAEB] dark:bg-[#E2EAEB] dark:text-[#0D1317]"
                        : "border-[#C8D6D9] bg-[#E2EAEB]/70 text-[#1C262D] dark:border-[#273640] dark:bg-[#172128] dark:text-[#E8EFF1]"
                    }`}
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={closeMenus}
                    className="flex-1 whitespace-nowrap rounded-xl bg-[#54626F] py-2.5 text-center text-sm font-medium text-white dark:bg-[#E2EAEB] dark:text-[#0D1317]"
                  >
                    Join ArtHub
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
