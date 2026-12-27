import "server-only";
import fs from "node:fs";
import path from "node:path";
import { get as blobGet, put as blobPut } from "@vercel/blob";
import { cacheLife, cacheTag } from "next/cache";
import {
  PROJECTS,
  type DeviceType,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatus,
} from "@/data/projects";

export const PROJECTS_CACHE_TAG = "portfolio-projects";
const BLOB_PATHNAME = "projects.json";
const LOCAL_FILE_PATH = path.join(process.cwd(), ".data", "projects.json");

const VALID_CATEGORIES = new Set<ProjectCategory>([
  "automotive",
  "fb_booking",
  "fitness_clubs",
  "ecommerce",
  "entertainment",
]);

const VALID_STATUSES = new Set<ProjectStatus>([
  "live_production",
  "in_development",
  "interactive_demo",
]);

const VALID_DEVICES = new Set<DeviceType>(["desktop", "mobile"]);

function hasBlobStorage(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function isSafeUrlOrPath(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) return !trimmed.startsWith("//");
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isNonEmptyString(val: unknown): val is string {
  return typeof val === "string" && val.trim().length > 0;
}

function sanitizeStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
    .slice(0, 8);
}

function sanitizeHexColor(value: unknown): string {
  if (typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value.trim())) {
    return value.trim().toUpperCase();
  }
  return "#10B981";
}

export function validateAndSanitizeProjects(raw: unknown): ProjectItem[] {
  if (!Array.isArray(raw)) {
    throw new Error("Projects payload must be an array.");
  }
  if (raw.length > 100) {
    throw new Error("Too many projects (max 100).");
  }

  const seenIds = new Set<string>();
  const normalized: ProjectItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== "object") {
      throw new Error("Each project must be an object.");
    }
    const p = item as Record<string, unknown>;
    const rawId = typeof p.id === "string" ? p.id.trim().toLowerCase() : "";
    const id = rawId.replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
    if (!id) throw new Error("Each project requires a valid id/slug.");
    if (seenIds.has(id)) throw new Error(`Duplicate project id: ${id}`);
    seenIds.add(id);

    const title = (p.title ?? {}) as Record<string, unknown>;
    const summary = (p.summary ?? {}) as Record<string, unknown>;
    const problemSolved = (p.problemSolved ?? {}) as Record<string, unknown>;
    const sectorTag = (p.sectorTag ?? {}) as Record<string, unknown>;
    const keyFeatures = (p.keyFeatures ?? {}) as Record<string, unknown>;
    const demoAccess = p.demoAccess as Record<string, unknown> | undefined;

    if (!isNonEmptyString(title.en)) {
      throw new Error(`Project "${id}" requires an English title.`);
    }
    if (!VALID_CATEGORIES.has(p.category as ProjectCategory)) {
      throw new Error(`Project "${id}" has an invalid category.`);
    }
    if (!VALID_STATUSES.has(p.status as ProjectStatus)) {
      throw new Error(`Project "${id}" has an invalid status.`);
    }
    if (!VALID_DEVICES.has(p.deviceType as DeviceType)) {
      throw new Error(`Project "${id}" has an invalid deviceType.`);
    }
    if (typeof p.url !== "string" || !isSafeUrlOrPath(p.url) || p.url.startsWith("/")) {
      throw new Error(`Project "${id}" requires a valid http(s) URL.`);
    }
    if (typeof p.image !== "string" || !isSafeUrlOrPath(p.image)) {
      throw new Error(
        `Project "${id}" image must start with "/" or "https://".`
      );
    }

    const demoEn =
      demoAccess && typeof demoAccess.en === "string"
        ? demoAccess.en.trim()
        : "";
    const demoAr =
      demoAccess && typeof demoAccess.ar === "string"
        ? demoAccess.ar.trim()
        : "";

    const featuresEn = sanitizeStringList(keyFeatures.en);
    const featuresAr = sanitizeStringList(keyFeatures.ar);

    const fallbackGradient =
      typeof p.fallbackGradient === "string" && p.fallbackGradient.trim()
        ? p.fallbackGradient.trim()
        : "from-emerald-950 via-zinc-900 to-zinc-950";

    const project: ProjectItem = {
      id,
      title: {
        en: title.en.trim(),
        ar: isNonEmptyString(title.ar) ? title.ar.trim() : title.en.trim(),
      },
      category: p.category as ProjectCategory,
      status: p.status as ProjectStatus,
      deviceType: p.deviceType as DeviceType,
      accentGlow: sanitizeHexColor(p.accentGlow),
      image: p.image.trim(),
      url: p.url.trim(),
      sectorTag: {
        en: isNonEmptyString(sectorTag.en) ? sectorTag.en.trim() : "Web Application",
        ar: isNonEmptyString(sectorTag.ar)
          ? sectorTag.ar.trim()
          : isNonEmptyString(sectorTag.en)
          ? sectorTag.en.trim()
          : "تطبيق ويب",
      },
      summary: {
        en: isNonEmptyString(summary.en) ? summary.en.trim() : "",
        ar: isNonEmptyString(summary.ar)
          ? summary.ar.trim()
          : isNonEmptyString(summary.en)
          ? summary.en.trim()
          : "",
      },
      problemSolved: {
        en: isNonEmptyString(problemSolved.en) ? problemSolved.en.trim() : "",
        ar: isNonEmptyString(problemSolved.ar)
          ? problemSolved.ar.trim()
          : isNonEmptyString(problemSolved.en)
          ? problemSolved.en.trim()
          : "",
      },
      keyFeatures: {
        en: featuresEn,
        ar: featuresAr.length > 0 ? featuresAr : featuresEn,
      },
      fallbackGradient,
    };

    if (demoEn || demoAr) {
      project.demoAccess = {
        en: demoEn || demoAr,
        ar: demoAr || demoEn,
      };
    }

    normalized.push(project);
  }

  return normalized;
}

export async function readProjectsUncached(): Promise<{
  projects: ProjectItem[];
  source: "blob" | "local" | "seed";
}> {
  if (hasBlobStorage()) {
    try {
      const result = await blobGet(BLOB_PATHNAME, {
        access: "private",
        useCache: false,
      });
      if (result && result.statusCode === 200 && result.stream) {
        const text = await new Response(result.stream).text();
        const parsed = JSON.parse(text) as unknown;
        return {
          projects: validateAndSanitizeProjects(parsed),
          source: "blob",
        };
      }
      return { projects: PROJECTS, source: "seed" };
    } catch {
      return { projects: PROJECTS, source: "seed" };
    }
  }

  try {
    if (fs.existsSync(LOCAL_FILE_PATH)) {
      const text = fs.readFileSync(LOCAL_FILE_PATH, "utf8");
      const parsed = JSON.parse(text) as unknown;
      return {
        projects: validateAndSanitizeProjects(parsed),
        source: "local",
      };
    }
  } catch {
    // Fall through to seed
  }

  return { projects: PROJECTS, source: "seed" };
}

export async function getCachedProjects(): Promise<ProjectItem[]> {
  "use cache";
  cacheTag(PROJECTS_CACHE_TAG);
  cacheLife("max");
  const { projects } = await readProjectsUncached();
  return projects;
}

export async function writeProjects(
  projects: ProjectItem[]
): Promise<{ source: "blob" | "local" }> {
  const payload = JSON.stringify(projects, null, 2);

  if (hasBlobStorage()) {
    await blobPut(BLOB_PATHNAME, payload, {
      access: "private",
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: "application/json",
    });
    return { source: "blob" };
  }

  fs.mkdirSync(path.dirname(LOCAL_FILE_PATH), { recursive: true });
  fs.writeFileSync(LOCAL_FILE_PATH, payload, "utf8");
  return { source: "local" };
}

export function getDefaultSeedProjects(): ProjectItem[] {
  return PROJECTS;
}
