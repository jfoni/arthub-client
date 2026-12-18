"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Globe, Compass, Share2, ArrowRight, Check } from "lucide-react";

function FooterBrandMark() {
  return (
    <span className="flex items-center gap-3 whitespace-nowrap">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#54626F]/25 bg-[#E2EAEB] text-[#54626F] dark:border-[#9FB0BA]/25 dark:bg-[#172128] dark:text-[#E2EAEB]">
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

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const QUICK_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#instagram", icon: InstagramIcon },
  { label: "Explore", href: "#explore", icon: Compass },
  { label: "Journal", href: "#journal", icon: Globe },
  { label: "Share", href: "#share", icon: Share2 },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[#C8D6D9]/80 bg-[#F3F7F8] dark:border-[#273640]/80 dark:bg-[#0D1317]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Brand summary */}
          <div className="space-y-4 md:col-span-5">
            <Link href="/" aria-label="ArtHub Home">
              <FooterBrandMark />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#54626F] dark:text-[#9FB0BA]">
              A quiet digital gallery connecting independent creators with collectors through curated
              editions and calm presentation.
            </p>

            {/* Social media icons (dummy links) */}
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  onClick={(e) => e.preventDefault()}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8D6D9] bg-[#E2EAEB]/70 text-[#54626F] transition hover:border-[#54626F] hover:text-[#1C262D] dark:border-[#273640] dark:bg-[#172128] dark:text-[#E2EAEB] dark:hover:border-[#9FB0BA]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C262D] dark:text-[#E8EFF1]">
              Quick Links
            </h2>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block text-sm text-[#54626F] transition hover:text-[#1C262D] dark:text-[#9FB0BA] dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter signup placeholder (frontend only) */}
          <div className="space-y-4 md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C262D] dark:text-[#E8EFF1]">
              Newsletter
            </h2>
            <p className="text-sm leading-relaxed text-[#54626F] dark:text-[#9FB0BA]">
              Receive occasional notes on new editions and studio releases.
            </p>

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="you@example.com"
                aria-label="Email address for newsletter"
                className="w-full min-w-0 rounded-full border border-[#C8D6D9] bg-white/85 px-4 py-2.5 text-sm text-[#1C262D] placeholder:text-[#7D8E98] focus:border-[#54626F] focus:outline-none dark:border-[#273640] dark:bg-[#172128] dark:text-[#E8EFF1] dark:placeholder:text-[#738590]"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#54626F] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#414D58] dark:bg-[#E2EAEB] dark:text-[#0D1317] dark:hover:bg-white"
              >
                {subscribed ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Joined</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-[#54626F] dark:text-[#9FB0BA]">
                Added to the preview list (frontend only).
              </p>
            )}
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C8D6D9]/80 pt-6 text-xs text-[#54626F] dark:border-[#273640] dark:text-[#9FB0BA] sm:flex-row">
          <p>© {new Date().getFullYear()} ArtHub Atelier. All rights reserved.</p>
          <p>Curated for collectors &amp; independent artists.</p>
        </div>
      </div>
    </footer>
  );
}
