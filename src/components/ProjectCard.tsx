"use client";

import { ExternalLink, Eye } from "lucide-react";
import { UI_COPY } from "@/data/content";
import {
  CATEGORY_OPTIONS,
  STATUS_CONFIG,
  type Language,
  type ProjectItem,
} from "@/data/projects";
import { ProjectMedia } from "./ProjectMedia";

interface ProjectCardProps {
  project: ProjectItem;
  lang: Language;
  hasLocalImage: boolean;
  onOpenOverview: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  lang,
  hasLocalImage,
  onOpenOverview,
}: ProjectCardProps) {
  const status = STATUS_CONFIG[project.status];
  const category = CATEGORY_OPTIONS.find((opt) => opt.id === project.category);

  // Place status pill at top-end on mobile cards so the top-start "Mobile App / PWA" badge never overlaps it
  const statusPositionClass =
    project.deviceType === "mobile" && hasLocalImage
      ? "end-3 top-3"
      : "start-3 top-3";

  return (
    <article
      id={`project-card-${project.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#18181B] transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600/90 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)]"
    >
      {/* 16:9 Uniform Media Container */}
      <div className="relative border-b border-zinc-800/80">
        <ProjectMedia
          project={project}
          lang={lang}
          hasLocalImage={hasLocalImage}
          variant="card"
        />
        <span
          className={`absolute z-20 inline-flex items-center gap-1.5 rounded-full bg-zinc-950/82 px-2.5 py-1 text-[10px] font-semibold shadow-sm backdrop-blur-md sm:text-[11px] ${statusPositionClass} ${status.badgeClass}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`}
            aria-hidden="true"
          />
          <span className="whitespace-nowrap">{status.label[lang]}</span>
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold tracking-tight text-white">
            {project.title[lang]}
          </h3>
        </div>

        {category ? (
          <span className="mt-1.5 inline-flex w-fit items-center rounded-md border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 text-[11px] font-medium text-zinc-400">
            {category.label[lang]}
          </span>
        ) : null}

        <p
          className={`mt-3 flex-1 text-sm text-zinc-400 ${
            lang === "en" ? "leading-relaxed" : "leading-7"
          }`}
        >
          {project.summary[lang]}
        </p>

        {/* Actions */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-zinc-800/80 pt-4">
          <button
            type="button"
            id={`overview-btn-${project.id}`}
            onClick={() => onOpenOverview(project)}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-zinc-700/80 bg-zinc-900/90 px-3 text-xs font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:text-[13px]"
          >
            <Eye className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
            <span className="truncate">{UI_COPY.showcase.quickOverviewBtn[lang]}</span>
          </button>

          <a
            id={`demo-link-${project.id}`}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:text-[13px]"
          >
            <span className="truncate">{UI_COPY.showcase.liveDemoBtn[lang]}</span>
            <ExternalLink
              className="h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
