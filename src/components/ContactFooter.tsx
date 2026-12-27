"use client";

import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { CONTACT, UI_COPY } from "@/data/content";
import type { Language } from "@/data/projects";

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

interface ContactFooterProps {
  lang: Language;
}

export function ContactFooter({ lang }: ContactFooterProps) {
  const currentYear = 2026;

  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#18181B] px-6 py-10 sm:px-12 sm:py-14">
          <div
            className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/[0.09] blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 start-10 h-56 w-56 rounded-full bg-sky-500/[0.06] blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {UI_COPY.contact.bannerTitle[lang]}
              </h2>
              <p
                className={`mt-3 text-sm text-zinc-400 sm:text-base ${
                  lang === "en" ? "leading-relaxed" : "leading-7"
                }`}
              >
                {UI_COPY.contact.bannerSubtitle[lang]}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <a
                id="footer-whatsapp-link"
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 transition-all hover:bg-emerald-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.contact.whatsappLabel[lang]}</span>
                <span dir="ltr" className="text-xs font-medium opacity-85">
                  {CONTACT.whatsappDisplay}
                </span>
              </a>

              <a
                id="footer-email-link"
                href={CONTACT.emailUrl}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/90 px-5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span dir="ltr">{CONTACT.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom links strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-800/80 pt-8 text-sm text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear}{" "}
            <span className="font-medium text-zinc-300">
              {CONTACT.brandName[lang]}
            </span>
            . {UI_COPY.contact.rights[lang]}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-emerald-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.contact.whatsappLabel[lang]}</span>
            </a>

            <a
              href={CONTACT.emailUrl}
              className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.contact.emailLabel[lang]}</span>
            </a>

            <a
              id="footer-github-link"
              href={CONTACT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{UI_COPY.contact.githubLabel[lang]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
