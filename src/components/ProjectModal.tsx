"use client";

import { useEffect } from "react";
import { CheckCircle2, ExternalLink, Lock, Sparkles, X } from "lucide-react";
import { UI_COPY } from "@/data/content";
import {
  CATEGORY_OPTIONS,
  STATUS_CONFIG,
  type Language,
  type ProjectItem,
} from "@/data/projects";
import { ProjectMedia } from "./ProjectMedia";

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  hasLocalImage: boolean;
  onClose: () => void;
}

export function ProjectModal({
  project,
  lang,
  hasLocalImage,
  onClose,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const status = STATUS_CONFIG[project.status];
  const category = CATEGORY_OPTIONS.find((opt) => opt.id === project.category);
  const isMobileShowcase = project.deviceType === "mobile" && hasLocalImage;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={UI_COPY.modal.closeLabel[lang]}
        onClick={onClose}
        className="modal-backdrop absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
      />

      {/* Modal surface: split phone+details for mobile apps, stacked 16:9+details for desktop */}
      <div
        className={`modal-panel relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl border border-zinc-700/80 bg-[#18181B] shadow-2xl ${
          isMobileShowcase ? "max-w-4xl md:flex-row" : "max-w-2xl"
        }`}
      >
        {isMobileShowcase ? (
          <>
            {/* Close icon pinned at top-end of modal (outside phone artwork on desktop) */}
            <button
              type="button"
              id="modal-close-icon-btn"
              onClick={onClose}
              aria-label={UI_COPY.modal.closeLabel[lang]}
              className="absolute end-4 top-4 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-zinc-950/75 text-zinc-200 backdrop-blur-md transition-colors hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Left/Start Phone Mockup Showcase (top on mobile) */}
            <div className="shrink-0 overflow-y-auto border-b border-zinc-800/80 bg-[#0C0C0F] md:w-[320px] md:overflow-visible md:border-b-0 md:border-e">
              <ProjectMedia
                project={project}
                lang={lang}
                hasLocalImage={hasLocalImage}
                variant="modal"
              />
            </div>

            {/* Right/End Details Column */}
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex-1 overflow-y-auto p-5 sm:p-7 md:pe-14">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full bg-zinc-950/75 px-2.5 py-0.5 text-[11px] font-semibold ${status.badgeClass}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`}
                      aria-hidden="true"
                    />
                    {status.label[lang]}
                  </span>
                  {category ? (
                    <span className="inline-flex items-center rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
                      {category.label[lang]}
                    </span>
                  ) : null}
                </div>

                <h2
                  id="project-modal-title"
                  className="mt-3 text-2xl font-bold tracking-tight text-white"
                >
                  {project.title[lang]}
                </h2>

                <p
                  className={`mt-2 text-sm text-zinc-400 ${
                    lang === "en" ? "leading-relaxed" : "leading-7"
                  }`}
                >
                  {project.summary[lang]}
                </p>

                <div className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{UI_COPY.modal.problemSolvedHeading[lang]}</span>
                  </div>
                  <p
                    className={`mt-1.5 text-sm font-medium text-zinc-100 ${
                      lang === "en" ? "leading-relaxed" : "leading-7"
                    }`}
                  >
                    {project.problemSolved[lang]}
                  </p>
                </div>

                <div className="mt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    {UI_COPY.modal.keyFeaturesHeading[lang]}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.keyFeatures[lang].map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm text-zinc-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span
                          className={
                            lang === "en" ? "leading-relaxed" : "leading-7"
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.demoAccess ? (
                  <div className="mt-5 rounded-xl border border-sky-500/20 bg-sky-500/[0.06] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
                      <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{UI_COPY.modal.demoAccessHeading[lang]}</span>
                    </div>
                    <p
                      className={`mt-1.5 text-sm text-zinc-200 ${
                        lang === "en" ? "leading-relaxed" : "leading-7"
                      }`}
                    >
                      {project.demoAccess[lang]}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="flex shrink-0 flex-col-reverse gap-2.5 border-t border-zinc-800/80 bg-zinc-950/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-end sm:px-7">
                <button
                  type="button"
                  id="modal-close-btn"
                  onClick={onClose}
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  {UI_COPY.modal.closeBtn[lang]}
                </button>
                <a
                  id="modal-open-demo-btn"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>{UI_COPY.modal.openLiveDemoBtn[lang]}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Top full-width 16:9 desktop preview banner */}
            <div className="relative shrink-0 border-b border-zinc-800/80">
              <ProjectMedia
                project={project}
                lang={lang}
                hasLocalImage={hasLocalImage}
                variant="modal"
              />

              <span
                className={`absolute start-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-zinc-950/82 px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur-md ${status.badgeClass}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`}
                  aria-hidden="true"
                />
                {status.label[lang]}
              </span>

              <button
                type="button"
                id="modal-close-icon-btn"
                onClick={onClose}
                aria-label={UI_COPY.modal.closeLabel[lang]}
                className="absolute end-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-zinc-950/75 text-zinc-200 backdrop-blur-md transition-colors hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2
                  id="project-modal-title"
                  className="text-2xl font-bold tracking-tight text-white"
                >
                  {project.title[lang]}
                </h2>
                {category ? (
                  <span className="inline-flex items-center rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
                    {category.label[lang]}
                  </span>
                ) : null}
              </div>

              <p
                className={`mt-2.5 text-sm text-zinc-400 ${
                  lang === "en" ? "leading-relaxed" : "leading-7"
                }`}
              >
                {project.summary[lang]}
              </p>

              <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.modal.problemSolvedHeading[lang]}</span>
                </div>
                <p
                  className={`mt-1.5 text-sm font-medium text-zinc-100 ${
                    lang === "en" ? "leading-relaxed" : "leading-7"
                  }`}
                >
                  {project.problemSolved[lang]}
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {UI_COPY.modal.keyFeaturesHeading[lang]}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.keyFeatures[lang].map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span
                        className={
                          lang === "en" ? "leading-relaxed" : "leading-7"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.demoAccess ? (
                <div className="mt-6 rounded-xl border border-sky-500/20 bg-sky-500/[0.06] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{UI_COPY.modal.demoAccessHeading[lang]}</span>
                  </div>
                  <p
                    className={`mt-1.5 text-sm text-zinc-200 ${
                      lang === "en" ? "leading-relaxed" : "leading-7"
                    }`}
                  >
                    {project.demoAccess[lang]}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="flex shrink-0 flex-col-reverse gap-2.5 border-t border-zinc-800/80 bg-zinc-950/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-end sm:px-7">
              <button
                type="button"
                id="modal-close-btn"
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                {UI_COPY.modal.closeBtn[lang]}
              </button>
              <a
                id="modal-open-demo-btn"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span>{UI_COPY.modal.openLiveDemoBtn[lang]}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
