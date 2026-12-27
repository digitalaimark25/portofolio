"use client";

import { ClipboardList, Headphones, Palette, Rocket } from "lucide-react";
import { UI_COPY } from "@/data/content";
import type { Language } from "@/data/projects";

interface HowWeWorkProps {
  lang: Language;
}

const STEP_ICONS = [ClipboardList, Palette, Rocket, Headphones];

export function HowWeWork({ lang }: HowWeWorkProps) {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-t border-zinc-800/70 bg-zinc-950/60"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {UI_COPY.process.sectionTitle[lang]}
          </h2>
          <p
            className={`mt-3 text-sm text-zinc-400 sm:text-base ${
              lang === "en" ? "leading-relaxed" : "leading-7"
            }`}
          >
            {UI_COPY.process.sectionSubtitle[lang]}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UI_COPY.process.steps.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <li
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-zinc-800/90 bg-[#18181B] p-6 transition-colors hover:border-zinc-700"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    dir="ltr"
                    className="font-mono text-sm font-semibold tabular-nums text-zinc-500"
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                  {step.title[lang]}
                </h3>
                <p
                  className={`mt-2 text-sm text-zinc-400 ${
                    lang === "en" ? "leading-relaxed" : "leading-7"
                  }`}
                >
                  {step.description[lang]}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
