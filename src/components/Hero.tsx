"use client";

import { ArrowDown, MessageCircle } from "lucide-react";
import { CONTACT, UI_COPY } from "@/data/content";
import type { Language } from "@/data/projects";

interface HeroProps {
  lang: Language;
  totalProjects: number;
  liveCount: number;
  sectorCount: number;
}

export function Hero({
  lang,
  totalProjects,
  liveCount,
  sectorCount,
}: HeroProps) {
  const handleScrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-800/60"
    >
      {/* Subtle atmospheric emerald & slate lighting */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute end-0 top-1/3 -z-10 h-[280px] w-[420px] rounded-full bg-sky-500/[0.05] blur-[100px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            className={`font-bold text-white ${
              lang === "en"
                ? "text-3xl leading-[1.12] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
                : "text-3xl leading-[1.3] sm:text-5xl lg:text-[3.25rem]"
            }`}
          >
            {UI_COPY.hero.headline[lang]}
          </h1>

          <p
            className={`mx-auto mt-6 max-w-2xl text-zinc-400 ${
              lang === "en"
                ? "text-base leading-relaxed sm:text-lg"
                : "text-base leading-loose sm:text-lg"
            }`}
          >
            {UI_COPY.hero.subtitle[lang]}
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              id="hero-explore-btn"
              onClick={handleScrollToProjects}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 transition-all hover:bg-emerald-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] sm:text-base"
            >
              <span>{UI_COPY.hero.primaryCta[lang]}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              id="hero-whatsapp-btn"
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-700/90 bg-zinc-900/90 px-6 text-sm font-semibold text-white transition-all hover:border-zinc-500 hover:bg-zinc-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] sm:text-base"
            >
              <MessageCircle
                className="h-4 w-4 text-emerald-400"
                aria-hidden="true"
              />
              <span>{UI_COPY.hero.secondaryCta[lang]}</span>
            </a>
          </div>

          {/* Quiet summary strip grounded in actual portfolio counts */}
          <dl className="mx-auto mt-14 grid max-w-xl grid-cols-3 divide-x divide-zinc-800/90 border-t border-zinc-800/80 pt-8 rtl:divide-x-reverse">
            <div className="px-2 sm:px-4">
              <dt className="text-xs text-zinc-500 sm:text-sm">
                {UI_COPY.hero.metrics.totalLabel[lang]}
              </dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                {totalProjects}
              </dd>
            </div>
            <div className="px-2 sm:px-4">
              <dt className="text-xs text-zinc-500 sm:text-sm">
                {UI_COPY.hero.metrics.liveLabel[lang]}
              </dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums text-emerald-400 sm:text-3xl">
                {liveCount}
              </dd>
            </div>
            <div className="px-2 sm:px-4">
              <dt className="text-xs text-zinc-500 sm:text-sm">
                {UI_COPY.hero.metrics.sectorsLabel[lang]}
              </dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums text-sky-400 sm:text-3xl">
                {sectorCount}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
