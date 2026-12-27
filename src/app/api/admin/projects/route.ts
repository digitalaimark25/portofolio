import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getDefaultSeedProjects,
  PROJECTS_CACHE_TAG,
  readProjectsUncached,
  validateAndSanitizeProjects,
  writeProjects,
} from "@/lib/projects-store";

async function requireAuth() {
  const ok = await isAdminAuthenticated();
  if (!ok) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

function invalidatePortfolioCache() {
  revalidateTag(PROJECTS_CACHE_TAG, { expire: 0 });
  revalidatePath("/");
}

export async function GET() {
  const unauth = await requireAuth();
  if (unauth) return unauth;

  const { projects, source } = await readProjectsUncached();
  return NextResponse.json(
    { projects, source },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PUT(request: Request) {
  const unauth = await requireAuth();
  if (unauth) return unauth;

  let body: { projects?: unknown };
  try {
    body = (await request.json()) as { projects?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  let validated;
  try {
    validated = validateAndSanitizeProjects(body.projects);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Invalid project data.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  try {
    const { source } = await writeProjects(validated);
    invalidatePortfolioCache();
    return NextResponse.json({ projects: validated, source });
  } catch (err) {
    console.error("Failed to save projects:", err);
    return NextResponse.json(
      { error: "Failed to persist project changes." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const unauth = await requireAuth();
  if (unauth) return unauth;

  let body: { action?: unknown };
  try {
    body = (await request.json()) as { action?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (body.action === "reset") {
    try {
      const defaults = getDefaultSeedProjects();
      const { source } = await writeProjects(defaults);
      invalidatePortfolioCache();
      return NextResponse.json({ projects: defaults, source });
    } catch (err) {
      console.error("Failed to reset projects:", err);
      return NextResponse.json(
        { error: "Failed to reset projects." },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}
