"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { UI_COPY } from "@/data/content";
import {
  CATEGORY_OPTIONS,
  type Language,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { ContactFooter } from "./ContactFooter";
import { Hero } from "./Hero";
import { HowWeWork } from "./HowWeWork";
import { Navbar } from "./Navbar";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

const LANG_STORAGE_KEY = "portfolio_lang";
const LANG_CHANGE_EVENT = "portfolio-lang-change";

function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
  };
}

function getLangSnapshot(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function getServerLangSnapshot(): Language {
  return "en";
}

function isImageAvailable(imagePath: string, localSet: Set<string>): boolean {
  if (/^https?:\/\//i.test(imagePath)) return true;
  return localSet.has(imagePath);
}

interface PortfolioClientProps {
  /** Live project list loaded from Vercel Blob / local store / seed */
  projects: ProjectItem[];
  /** Paths under /public (e.g. "/projects/carz-wash.jpg") detected on disk at render time */
  availableImages: string[];
}

export function PortfolioClient({
  projects,
  availableImages,
}: PortfolioClientProps) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getServerLangSnapshot
  );
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>(
    "all"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  // Synchronize document direction & language whenever lang changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const availableImageSet = useMemo(
    () => new Set(availableImages),
    [availableImages]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: projects.length };
    for (const project of projects) {
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  const liveCount = useMemo(
    () =>
      projects.filter((project) => project.status === "live_production").length,
    [projects]
  );

  const sectorCount = useMemo(
    () => new Set(projects.map((project) => project.category)).size,
    [projects]
  );

  const handleToggleLang = () => {
    const nextLang: Language = lang === "en" ? "ar" : "en";
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors in private browsing
    }
    window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
  };

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`min-h-screen bg-[#09090B] text-zinc-100 ${
        lang === "ar" ? "font-arabic" : "font-sans"
      }`}
    >
      <Navbar lang={lang} onToggleLang={handleToggleLang} />

      <main>
        <Hero
          lang={lang}
          totalProjects={projects.length}
          liveCount={liveCount}
          sectorCount={sectorCount}
        />

        {/* Filterable Project Showcase */}
        <section
          id="projects"
          className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {UI_COPY.showcase.sectionTitle[lang]}
              </h2>
              <p
                className={`mt-2.5 text-sm text-zinc-400 sm:text-base ${
                  lang === "en" ? "leading-relaxed" : "leading-7"
                }`}
              >
                {UI_COPY.showcase.sectionSubtitle[lang]}
              </p>
            </div>

            <p className="text-xs font-medium text-zinc-500 sm:text-sm">
              {UI_COPY.showcase.showingCount[lang](filteredProjects.length)}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Project categories"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CATEGORY_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              const count = categoryCounts[option.id] ?? 0;

              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  id={`filter-${option.id}`}
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(option.id)}
                  className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:text-sm ${
                    isActive
                      ? "border-emerald-500 bg-emerald-500 text-zinc-950 font-semibold"
                      : "border-zinc-800 bg-[#18181B] text-zinc-300 hover:border-zinc-600 hover:text-white"
                  }`}
                >
                  <span>{option.label[lang]}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums leading-none ${
                      isActive
                        ? "bg-zinc-950/15 text-zinc-950"
                        : "bg-zinc-800 text-zinc-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Responsive Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
          {filteredProjects.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  lang={lang}
                  hasLocalImage={isImageAvailable(
                    project.image,
                    availableImageSet
                  )}
                  onOpenOverview={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-zinc-800 bg-[#18181B] p-12 text-center text-sm text-zinc-400">
              {UI_COPY.showcase.emptyState[lang]}
            </div>
          )}
        </section>

        <HowWeWork lang={lang} />
      </main>

      <ContactFooter lang={lang} />

      <ProjectModal
        project={selectedProject}
        lang={lang}
        hasLocalImage={
          selectedProject
            ? isImageAvailable(selectedProject.image, availableImageSet)
            : false
        }
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
