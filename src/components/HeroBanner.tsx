"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

interface SlideItem {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  artist: string;
  medium: string;
  price: string;
  image: string;
}

const HERO_SLIDES: SlideItem[] = [
  {
    id: 1,
    badge: "Curated Digital Edition",
    title: "Discover & Buy Original Art",
    subtitle:
      "Explore museum-grade digital paintings, contemporary canvases, and limited editions crafted directly by independent artists.",
    artist: "Elena Rostova",
    medium: "Digital Fine Art",
    price: "$480",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 2,
    badge: "Featured Collection",
    title: "Collectors Meet Visionaries",
    subtitle:
      "Acquire authentic artworks with transparent provenance, direct artist support, and secure checkout.",
    artist: "Tariq Mahmud",
    medium: "Oil & Mixed Media",
    price: "$650",
    image:
      "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: 3,
    badge: "New Arrivals",
    title: "Spaces Shaped by Craft",
    subtitle:
      "Bring calm, minimalist aesthetics to your studio, workspace, or private collection with handpicked contemporary art.",
    artist: "Mei Lin Zhou",
    medium: "Contemporary Abstract",
    price: "$920",
    image:
      "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1400&q=90",
  },
];

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden border-b border-[#C8D6D9]/80 bg-[#F3F7F8] dark:border-[#273640]/80 dark:bg-[#0D1317]"
    >
      {/* Subtle ambient background glow */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#E2EAEB]/80 blur-3xl dark:bg-[#1E2C36]/50" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-[#C8D6D9]/40 blur-3xl dark:bg-[#172128]/50" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-14 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-20">
        {/* Left: Editorial Copy & Controls */}
        <div className="space-y-7 lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C8D6D9] bg-[#E2EAEB]/80 px-4 py-1.5 text-xs font-medium tracking-wider text-[#54626F] uppercase dark:border-[#273640] dark:bg-[#172128] dark:text-[#9FB0BA]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#54626F] dark:bg-[#E2EAEB]" />
                <span>{currentSlide.badge}</span>
              </span>

              <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#1C262D] dark:text-[#E8EFF1] sm:text-5xl lg:text-[56px]">
                {currentSlide.title}
              </h1>

              <p className="max-w-lg text-base leading-[1.75] text-[#54626F] dark:text-[#9FB0BA] sm:text-lg">
                {currentSlide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/artworks"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#54626F] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#414D58] dark:bg-[#E2EAEB] dark:text-[#0D1317] dark:hover:bg-white"
            >
              <span>Browse Artworks</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="/register"
              className="inline-flex items-center whitespace-nowrap rounded-full border border-[#C8D6D9] bg-white/80 px-7 py-3.5 text-sm font-medium text-[#1C262D] transition hover:border-[#54626F] dark:border-[#273640] dark:bg-[#172128] dark:text-[#E8EFF1] dark:hover:border-[#9FB0BA]"
            >
              Sell Your Work
            </Link>
          </div>

          {/* Slider Navigation & Dots */}
          <div className="flex items-center justify-between border-t border-[#C8D6D9]/80 pt-6 dark:border-[#273640]">
            <div className="flex items-center gap-2.5">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-8 bg-[#54626F] dark:bg-[#E2EAEB]"
                      : "w-2 bg-[#C8D6D9] hover:bg-[#9FB0BA] dark:bg-[#273640]"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous artwork slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8D6D9] bg-[#E2EAEB]/60 text-[#54626F] transition hover:border-[#54626F] hover:text-[#1C262D] dark:border-[#273640] dark:bg-[#172128] dark:text-[#E2EAEB] dark:hover:border-[#9FB0BA]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next artwork slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8D6D9] bg-[#E2EAEB]/60 text-[#54626F] transition hover:border-[#54626F] hover:text-[#1C262D] dark:border-[#273640] dark:bg-[#172128] dark:text-[#E2EAEB] dark:hover:border-[#9FB0BA]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Artwork Showcase Frame */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[#C8D6D9] bg-white/80 p-3 shadow-sm backdrop-blur dark:border-[#273640] dark:bg-[#172128]/90">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#1C262D] sm:aspect-[16/11] lg:aspect-[4/3.6]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Soft bottom gradient for readable artwork caption */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1317]/80 via-[#0D1317]/15 to-transparent" />

              {/* Top slide counter */}
              <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/25 px-3.5 py-1 text-xs font-medium tracking-wider text-white backdrop-blur-md">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </div>

              {/* Bottom Artwork Details */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E2EAEB]/80">
                    {currentSlide.medium}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium">
                    {currentSlide.artist}
                  </p>
                </div>
                <span className="whitespace-nowrap rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur-md">
                  {currentSlide.price}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
