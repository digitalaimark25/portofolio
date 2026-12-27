"use client";

import { useState } from "react";
import { Smartphone } from "lucide-react";
import { UI_COPY } from "@/data/content";
import type { Language, ProjectItem } from "@/data/projects";
import { CategoryIcon } from "./CategoryIcon";

interface ProjectMediaProps {
  project: ProjectItem;
  lang: Language;
  /** True when the image file exists inside public/projects/ at render time */
  hasLocalImage: boolean;
  /** Card (16:9 uniform grid) vs modal preview */
  variant?: "card" | "modal";
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ProjectMedia({
  project,
  lang,
  hasLocalImage,
  variant = "card",
}: ProjectMediaProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = hasLocalImage && !imageError;
  const hostname = getHostname(project.url);

  if (showImage && project.deviceType === "desktop") {
    return (
      <div
        className={`relative w-full overflow-hidden bg-zinc-950 ring-1 ring-inset ring-white/10 ${
          variant === "card" ? "aspect-video" : "aspect-[2.15/1]"
        }`}
      >
        {/* Subtle full-bleed ambient backdrop so ultra-wide screenshots sit edge-to-edge without cropping headline text */}
        {variant === "card" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-85 blur-xl"
          />
        ) : null}

        {/* Crisp full-width desktop screenshot (zero horizontal clipping on hero copy) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title[lang]}
          loading={variant === "modal" ? "eager" : "lazy"}
          onError={() => setImageError(true)}
          className={`relative z-10 h-full w-full transition-transform duration-500 ease-out ${
            variant === "card"
              ? "object-contain group-hover:scale-[1.03]"
              : "object-cover object-top"
          }`}
        />

        <div
          className="pointer-events-none absolute inset-0 z-20 ring-1 ring-inset ring-white/10"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (showImage && project.deviceType === "mobile") {
    const glowStyle = {
      background: `radial-gradient(circle at 50% 62%, ${project.accentGlow}2e 0%, ${project.accentGlow}0d 42%, transparent 72%)`,
    };

    if (variant === "modal") {
      return (
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#0C0C0F] px-6 pb-8 pt-14 md:h-full md:py-10">
          {/* Ambient brand glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={glowStyle}
            aria-hidden="true"
          />

          {/* Subtle Mobile App / PWA badge */}
          <span className="absolute start-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/80 px-2.5 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur-md">
            <Smartphone className="h-3 w-3 text-zinc-400" aria-hidden="true" />
            <span>{UI_COPY.showcase.mobileAppBadge[lang]}</span>
          </span>

          {/* Complete realistic smartphone mockup */}
          <div className="relative z-10 w-[212px] overflow-hidden rounded-[30px] border-[5px] border-zinc-800 bg-zinc-950 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] ring-1 ring-white/10 sm:w-[232px]">
            {/* Minimal top bezel bar keeps app header logos clear of rounded corners */}
            <div className="flex h-5 w-full items-center justify-center bg-zinc-950">
              <div
                className="h-1.5 w-11 rounded-full bg-zinc-800/90"
                aria-hidden="true"
              />
            </div>
            <div className="relative aspect-[462/944] w-full overflow-hidden bg-zinc-950">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title[lang]}
                loading="eager"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      );
    }

    // Card 16:9 mobile mockup showcase
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-[#0C0C0F] ring-1 ring-inset ring-white/5">
        {/* Ambient radial brand glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={glowStyle}
          aria-hidden="true"
        />

        {/* Subtle Mobile App / PWA pill in top-start */}
        <span className="absolute start-3 top-3 z-20 inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/80 px-2 py-0.5 text-[10px] font-medium text-zinc-200 backdrop-blur-md sm:px-2.5 sm:py-1 sm:text-[11px]">
          <Smartphone className="h-3 w-3 shrink-0 text-zinc-400" aria-hidden="true" />
          <span className="whitespace-nowrap">
            {UI_COPY.showcase.mobileAppBadge[lang]}
          </span>
        </span>

        {/* Centered smartphone frame peeking cleanly up from bottom */}
        <div className="relative z-10 flex h-full w-full items-end justify-center pt-11 sm:pt-12">
          <div className="relative w-[44%] min-w-[140px] max-w-[180px] translate-y-2 overflow-hidden rounded-t-[20px] border-[4px] border-b-0 border-zinc-800 bg-zinc-950 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.8)] ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
            {/* Minimal top bezel bar keeps app logos cleanly below curved bezel corners */}
            <div className="flex h-3.5 w-full items-center justify-center bg-zinc-950">
              <div
                className="h-1 w-8 rounded-full bg-zinc-800/90"
                aria-hidden="true"
              />
            </div>
            <div className="relative aspect-[462/500] w-full overflow-hidden bg-zinc-950">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title[lang]}
                loading="lazy"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top"
              />
              {/* Soft bottom vignette so phone blends naturally into card edge */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-zinc-950/55 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback gradient frame (used only if an image file is missing or fails to load)
  const frameHeightClass =
    variant === "modal" ? "h-44 sm:h-52 w-full" : "aspect-video w-full";

  return (
    <div
      className={`relative ${frameHeightClass} overflow-hidden bg-gradient-to-br ${project.fallbackGradient} flex flex-col justify-end p-5 sm:p-6 pt-14`}
    >
      <div
        className="pointer-events-none absolute -end-10 -top-10 h-44 w-44 rounded-full bg-white/[0.045] blur-3xl transition-opacity duration-500 group-hover:bg-white/[0.08]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-12 -start-12 h-36 w-36 rounded-full bg-emerald-500/[0.06] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute end-5 top-1/2 -translate-y-1/2 text-white/[0.04] transition-transform duration-500 group-hover:scale-105"
        aria-hidden="true"
      >
        <CategoryIcon
          category={project.category}
          className={variant === "modal" ? "h-28 w-28" : "h-20 w-20"}
        />
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        <div>
          <div className="flex items-center gap-2 text-zinc-300/90">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.07]">
              <CategoryIcon category={project.category} className="h-3.5 w-3.5" />
            </span>
            <p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-400">
              {project.sectorTag[lang]}
            </p>
          </div>
          <p
            className={`mt-2 font-semibold text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ${
              variant === "modal"
                ? "text-2xl sm:text-3xl tracking-tight"
                : "text-xl sm:text-[22px] tracking-tight"
            }`}
          >
            {project.title[lang]}
          </p>
        </div>

        <div className="flex items-center">
          <span
            dir="ltr"
            className="max-w-full truncate rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-[11px] font-medium tracking-wide text-zinc-300/90 backdrop-blur-sm"
          >
            {hostname}
          </span>
        </div>
      </div>
    </div>
  );
}
