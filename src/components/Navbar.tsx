"use client";

import { Globe, MessageCircle } from "lucide-react";
import { CONTACT, UI_COPY } from "@/data/content";
import type { Language } from "@/data/projects";

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-sm font-bold tracking-tight text-emerald-400 transition-colors group-hover:border-emerald-400/50 group-hover:bg-emerald-500/15">
            MA
          </div>
          <div className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-white sm:text-base">
              {CONTACT.brandName[lang]}
            </span>
            <span className="hidden truncate text-xs text-zinc-400 sm:block">
              {CONTACT.brandSubtitle[lang]}
            </span>
          </div>
        </a>

        {/* Subtle desktop anchor links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-zinc-400 md:flex"
        >
          <a
            href="#projects"
            className="transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
          >
            {UI_COPY.nav.projectsLink[lang]}
          </a>
          <a
            href="#process"
            className="transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
          >
            {UI_COPY.nav.processLink[lang]}
          </a>
        </nav>

        {/* Actions: Language Toggle + WhatsApp CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            id="lang-toggle-btn"
            onClick={onToggleLang}
            aria-label={UI_COPY.nav.langToggleAria[lang]}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:text-sm"
          >
            <Globe className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            <span>{UI_COPY.nav.langToggle[lang]}</span>
          </button>

          <a
            id="nav-whatsapp-cta"
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-emerald-500 px-3.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-emerald-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{UI_COPY.nav.whatsappCta[lang]}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
