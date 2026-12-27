"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  Monitor,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Smartphone,
  Trash2,
  X,
} from "lucide-react";
import {
  CATEGORY_OPTIONS,
  STATUS_CONFIG,
  type DeviceType,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatus,
} from "@/data/projects";

type StorageSource = "blob" | "local" | "seed";

const GRADIENT_PRESETS = [
  { label: "Emerald", value: "from-emerald-950 via-zinc-900 to-zinc-950" },
  { label: "Sky", value: "from-sky-950 via-zinc-900 to-zinc-950" },
  { label: "Amber", value: "from-amber-950/70 via-zinc-900 to-zinc-950" },
  { label: "Cyan", value: "from-cyan-950 via-zinc-900 to-zinc-950" },
  { label: "Slate", value: "from-slate-800 via-zinc-900 to-zinc-950" },
  { label: "Stone", value: "from-stone-800 via-zinc-900 to-zinc-950" },
];

const STATUS_LIST: ProjectStatus[] = [
  "live_production",
  "interactive_demo",
  "in_development",
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function createEmptyProject(): ProjectItem {
  return {
    id: "",
    title: { en: "", ar: "" },
    category: "fb_booking",
    status: "in_development",
    deviceType: "desktop",
    accentGlow: "#10B981",
    image: "/projects/new-project.webp",
    url: "https://",
    sectorTag: { en: "", ar: "" },
    summary: { en: "", ar: "" },
    problemSolved: { en: "", ar: "" },
    keyFeatures: { en: [], ar: [] },
    demoAccess: undefined,
    fallbackGradient: GRADIENT_PRESETS[0].value,
  };
}

interface EditorModalProps {
  initial: ProjectItem;
  isNew: boolean;
  saving: boolean;
  error: string | null;
  onCancel: () => void;
  onSave: (project: ProjectItem, isNew: boolean) => void;
}

function ProjectEditorModal({
  initial,
  isNew,
  saving,
  error,
  onCancel,
  onSave,
}: EditorModalProps) {
  const [draft, setDraft] = useState<ProjectItem>(initial);
  const [featuresEnText, setFeaturesEnText] = useState(
    initial.keyFeatures.en.join("\n")
  );
  const [featuresArText, setFeaturesArText] = useState(
    initial.keyFeatures.ar.join("\n")
  );
  const [demoEn, setDemoEn] = useState(initial.demoAccess?.en ?? "");
  const [demoAr, setDemoAr] = useState(initial.demoAccess?.ar ?? "");
  const [activeTab, setActiveTab] = useState<"en" | "ar">("en");
  const [idTouched, setIdTouched] = useState(!isNew);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedFeaturesEn = featuresEnText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const cleanedFeaturesAr = featuresArText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const payload: ProjectItem = {
      ...draft,
      id: draft.id.trim() || slugify(draft.title.en),
      keyFeatures: {
        en: cleanedFeaturesEn,
        ar: cleanedFeaturesAr.length > 0 ? cleanedFeaturesAr : cleanedFeaturesEn,
      },
      demoAccess:
        demoEn.trim() || demoAr.trim()
          ? {
              en: demoEn.trim() || demoAr.trim(),
              ar: demoAr.trim() || demoEn.trim(),
            }
          : undefined,
    };
    onSave(payload, isNew);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
    >
      <button
        type="button"
        aria-label="Close editor"
        onClick={onCancel}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-700/80 bg-[#18181B] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4 sm:px-6">
          <h2
            id="editor-modal-title"
            className="text-lg font-semibold text-white"
          >
            {isNew ? "Add New Project" : `Edit: ${initial.title.en}`}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          {error ? (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          {/* Language tab selector for copy fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Project ID (slug)
              </label>
              <input
                type="text"
                required
                disabled={!isNew}
                value={draft.id}
                onChange={(e) => {
                  setIdTouched(true);
                  setDraft((prev) => ({ ...prev, id: slugify(e.target.value) }));
                }}
                placeholder="e.g. my-restaurant"
                className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none disabled:opacity-50"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Live URL
              </label>
              <input
                type="url"
                required
                value={draft.url}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, url: e.target.value }))
                }
                placeholder="https://example.vercel.app"
                className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Category
              </label>
              <select
                value={draft.category}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    category: e.target.value as ProjectCategory,
                  }))
                }
                className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
              >
                {CATEGORY_OPTIONS.filter((c) => c.id !== "all").map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Status
              </label>
              <select
                value={draft.status}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    status: e.target.value as ProjectStatus,
                  }))
                }
                className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
              >
                {STATUS_LIST.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_CONFIG[s].label.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Device Framing
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["desktop", "mobile"] as DeviceType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({ ...prev, deviceType: type }))
                    }
                    className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border text-xs font-medium transition-colors ${
                      draft.deviceType === type
                        ? "border-emerald-500 bg-emerald-500/15 text-emerald-300"
                        : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {type === "desktop" ? (
                      <Monitor className="h-3.5 w-3.5" />
                    ) : (
                      <Smartphone className="h-3.5 w-3.5" />
                    )}
                    <span className="capitalize">{type}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Accent Glow (Hex)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={draft.accentGlow}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      accentGlow: e.target.value.toUpperCase(),
                    }))
                  }
                  className="h-10 w-12 cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 p-1"
                />
                <input
                  type="text"
                  value={draft.accentGlow}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, accentGlow: e.target.value }))
                  }
                  placeholder="#10B981"
                  className="h-10 flex-1 rounded-lg border border-zinc-700 bg-zinc-900 px-3 font-mono text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Screenshot Path or Image URL
              </label>
              <input
                type="text"
                required
                value={draft.image}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, image: e.target.value }))
                }
                placeholder="/projects/my-site.webp or https://..."
                className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-zinc-500">
                Use a file in <code className="text-zinc-400">/projects/...</code>{" "}
                or any direct <code className="text-zinc-400">https://</code>{" "}
                image URL. If missing, the card displays a clean gradient fallback.
              </p>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Fallback Gradient Preset
              </label>
              <div className="flex flex-wrap gap-2">
                {GRADIENT_PRESETS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        fallbackGradient: preset.value,
                      }))
                    }
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      draft.fallbackGradient === preset.value
                        ? "border-emerald-500 bg-emerald-500/15 text-emerald-300"
                        : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bilingual Copy Tabs */}
          <div className="border-t border-zinc-800 pt-5">
            <div className="mb-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("en")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === "en"
                    ? "bg-emerald-500 text-zinc-950"
                    : "bg-zinc-900 text-zinc-400 hover:text-white"
                }`}
              >
                English Copy (LTR)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("ar")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === "ar"
                    ? "bg-emerald-500 text-zinc-950"
                    : "bg-zinc-900 text-zinc-400 hover:text-white"
                }`}
              >
                Arabic Copy (RTL)
              </button>
            </div>

            {activeTab === "en" ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                      Title (EN) *
                    </label>
                    <input
                      type="text"
                      required
                      value={draft.title.en}
                      onChange={(e) => {
                        const value = e.target.value;
                        setDraft((prev) => ({
                          ...prev,
                          id: isNew && !idTouched ? slugify(value) : prev.id,
                          title: { ...prev.title, en: value },
                        }));
                      }}
                      className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                      Sector Tag (EN)
                    </label>
                    <input
                      type="text"
                      value={draft.sectorTag.en}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          sectorTag: { ...prev.sectorTag, en: e.target.value },
                        }))
                      }
                      placeholder="e.g. Restaurant Table Reservations"
                      className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                    1-Sentence Business Summary (EN)
                  </label>
                  <textarea
                    rows={2}
                    value={draft.summary.en}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        summary: { ...prev.summary, en: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                    Problem Solved (EN)
                  </label>
                  <input
                    type="text"
                    value={draft.problemSolved.en}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        problemSolved: {
                          ...prev.problemSolved,
                          en: e.target.value,
                        },
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                    Key Features (EN — one bullet per line)
                  </label>
                  <textarea
                    rows={4}
                    value={featuresEnText}
                    onChange={(e) => setFeaturesEnText(e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                    Demo Access Note (EN — optional)
                  </label>
                  <textarea
                    rows={2}
                    value={demoEn}
                    onChange={(e) => setDemoEn(e.target.value)}
                    placeholder="Leave blank if no admin panel note is needed"
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4" dir="rtl">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                      العنوان (AR)
                    </label>
                    <input
                      type="text"
                      value={draft.title.ar}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          title: { ...prev.title, ar: e.target.value },
                        }))
                      }
                      className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                      تصنيف النشاط (AR)
                    </label>
                    <input
                      type="text"
                      value={draft.sectorTag.ar}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          sectorTag: { ...prev.sectorTag, ar: e.target.value },
                        }))
                      }
                      className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                    وصف مختصر من جملة واحدة (AR)
                  </label>
                  <textarea
                    rows={2}
                    value={draft.summary.ar}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        summary: { ...prev.summary, ar: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                    المشكلة التي يحلها النظام (AR)
                  </label>
                  <input
                    type="text"
                    value={draft.problemSolved.ar}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        problemSolved: {
                          ...prev.problemSolved,
                          ar: e.target.value,
                        },
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                    المزايا الرئيسية (AR — ميزة في كل سطر)
                  </label>
                  <textarea
                    rows={4}
                    value={featuresArText}
                    onChange={(e) => setFeaturesArText(e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                    ملاحظة تجربة لوحة التحكم (AR — اختياري)
                  </label>
                  <textarea
                    rows={2}
                    value={demoAr}
                    onChange={(e) => setDemoAr(e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-zinc-800 bg-zinc-950/70 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-4 text-sm font-medium text-zinc-200 hover:bg-zinc-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{isNew ? "Create Project" : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export function AdminDashboard() {
  const [authState, setAuthState] = useState<
    "checking" | "unconfigured" | "logged_out" | "authenticated"
  >("checking");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [source, setSource] = useState<StorageSource>("seed");
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [editorState, setEditorState] = useState<{
    project: ProjectItem;
    isNew: boolean;
  } | null>(null);
  const [editorSaving, setEditorSaving] = useState(false);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const showToast = useCallback((text: string, type: "success" | "error" = "success") => {
    setToast({ text, type });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3200);
  }, []);

  const fetchProjects = useCallback(async () => {
    setLoadingProjects(true);
    try {
      const res = await fetch("/api/admin/projects", { cache: "no-store" });
      if (res.status === 401) {
        setAuthState("logged_out");
        return;
      }
      if (!res.ok) {
        showToast("Could not load projects.", "error");
        return;
      }
      const data = (await res.json()) as {
        projects: ProjectItem[];
        source: StorageSource;
      };
      setProjects(data.projects);
      setSource(data.source);
    } finally {
      setLoadingProjects(false);
    }
  }, [showToast]);

  useEffect(() => {
    async function check() {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = (await res.json()) as {
          configured: boolean;
          authenticated: boolean;
        };
        if (!data.configured) {
          setAuthState("unconfigured");
        } else if (data.authenticated) {
          setAuthState("authenticated");
          await fetchProjects();
        } else {
          setAuthState("logged_out");
        }
      } catch {
        setAuthState("logged_out");
      }
    }
    check();
  }, [fetchProjects]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setAuthError(data.error ?? "Login failed.");
        return;
      }
      setPassword("");
      setAuthState("authenticated");
      await fetchProjects();
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthState("logged_out");
    setProjects([]);
  };

  const persistProjects = async (
    nextProjects: ProjectItem[],
    successMsg: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const res = await fetch("/api/admin/projects", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projects: nextProjects }),
    });
    const data = (await res.json()) as {
      projects?: ProjectItem[];
      source?: StorageSource;
      error?: string;
    };
    if (res.status === 401) {
      setAuthState("logged_out");
      return { ok: false, error: "Session expired. Please sign in again." };
    }
    if (!res.ok || !data.projects) {
      return { ok: false, error: data.error ?? "Save failed." };
    }
    setProjects(data.projects);
    if (data.source) setSource(data.source);
    showToast(successMsg, "success");
    return { ok: true };
  };

  const handleQuickStatus = async (projectId: string, status: ProjectStatus) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target || target.status === status) return;
    setBusyId(projectId);
    try {
      const next = projects.map((p) =>
        p.id === projectId ? { ...p, status } : p
      );
      const result = await persistProjects(
        next,
        `${target.title.en} → ${STATUS_CONFIG[status].label.en}`
      );
      if (!result.ok && result.error) showToast(result.error, "error");
    } finally {
      setBusyId(null);
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const swapIndex = index + direction;
    if (swapIndex < 0 || swapIndex >= projects.length) return;
    const next = [...projects];
    const [moved] = next.splice(index, 1);
    next.splice(swapIndex, 0, moved);
    setBusyId(moved.id);
    try {
      const result = await persistProjects(next, "Order updated on live site.");
      if (!result.ok && result.error) showToast(result.error, "error");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (projectId: string) => {
    setBusyId(projectId);
    try {
      const target = projects.find((p) => p.id === projectId);
      const next = projects.filter((p) => p.id !== projectId);
      const result = await persistProjects(
        next,
        `Deleted "${target?.title.en ?? projectId}".`
      );
      setConfirmDeleteId(null);
      if (!result.ok && result.error) showToast(result.error, "error");
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveEditor = async (draft: ProjectItem, isNew: boolean) => {
    setEditorSaving(true);
    setEditorError(null);
    try {
      const next = isNew
        ? [draft, ...projects]
        : projects.map((p) => (p.id === draft.id ? draft : p));
      const result = await persistProjects(
        next,
        isNew
          ? `Added "${draft.title.en}" to live site.`
          : `Saved "${draft.title.en}".`
      );
      if (!result.ok) {
        setEditorError(result.error ?? "Unable to save project.");
        return;
      }
      setEditorState(null);
    } finally {
      setEditorSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    setBusyId("__reset__");
    try {
      const res = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = (await res.json()) as {
        projects?: ProjectItem[];
        source?: StorageSource;
        error?: string;
      };
      if (!res.ok || !data.projects) {
        showToast(data.error ?? "Reset failed.", "error");
        return;
      }
      setProjects(data.projects);
      if (data.source) setSource(data.source);
      setConfirmReset(false);
      showToast("Restored default 9 projects.", "success");
    } finally {
      setBusyId(null);
    }
  };

  if (authState === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090B] text-zinc-400">
        <Loader2 className="h-6 w-6 animate-spin text-emerald-400" />
      </div>
    );
  }

  if (authState === "unconfigured") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090B] p-4">
        <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-[#18181B] p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-white">
            Admin Password Not Set
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Add an <code className="text-zinc-200">ADMIN_PASSWORD</code>{" "}
            environment variable in Vercel Project Settings (or{" "}
            <code className="text-zinc-200">.env.local</code> for local testing)
            and redeploy to enable login.
          </p>
        </div>
      </div>
    );
  }

  if (authState === "logged_out") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090B] p-4">
        <form
          onSubmit={handleLogin}
          id="admin-login-form"
          className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-[#18181B] p-6 shadow-2xl sm:p-8"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Portfolio Admin</h1>
              <p className="text-xs text-zinc-400">Owner access only</p>
            </div>
          </div>

          <div className="mt-6">
            <label
              htmlFor="admin-password-input"
              className="mb-1.5 block text-xs font-medium text-zinc-400"
            >
              Admin Password
            </label>
            <div className="relative">
              <input
                id="admin-password-input"
                type={showPassword ? "text" : "password"}
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="h-11 w-full rounded-xl border border-zinc-700 bg-zinc-900 pe-10 ps-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {authError ? (
            <p className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">
              {authError}
            </p>
          ) : null}

          <button
            type="submit"
            id="admin-login-btn"
            disabled={loggingIn}
            className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
          >
            {loggingIn ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            <span>Sign In</span>
          </button>

          <Link
            href="/"
            className="mt-4 block text-center text-xs text-zinc-500 transition-colors hover:text-zinc-300"
          >
            ← Back to public portfolio
          </Link>
        </form>
      </div>
    );
  }

  const liveCount = projects.filter((p) => p.status === "live_production").length;
  const demoCount = projects.filter((p) => p.status === "interactive_demo").length;
  const devCount = projects.filter((p) => p.status === "in_development").length;

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-xs font-bold text-emerald-400">
              MA
            </div>
            <div>
              <h1 className="text-sm font-bold text-white sm:text-base">
                Portfolio Admin
              </h1>
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                <Database className="h-3 w-3 text-emerald-400" />
                <span>
                  {source === "blob"
                    ? "Live · Vercel Blob"
                    : source === "local"
                    ? "Local Dev Store"
                    : "Default Seed (saves to storage on edit)"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-xs font-medium text-zinc-200 hover:border-zinc-500 hover:text-white"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              id="admin-add-project-btn"
              onClick={() => {
                setEditorError(null);
                setEditorState({ project: createEmptyProject(), isNew: true });
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
            >
              <Plus className="h-4 w-4" />
              <span>Add Project</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 text-xs font-medium text-zinc-400 hover:border-zinc-600 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Metrics */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-zinc-800 bg-[#18181B] p-4">
            <p className="text-xs text-zinc-500">Total Projects</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-white">
              {projects.length}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-[#18181B] p-4">
            <p className="text-xs text-zinc-500">Live Production</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-400">
              {liveCount}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-[#18181B] p-4">
            <p className="text-xs text-zinc-500">Interactive Demo</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-sky-400">
              {demoCount}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-[#18181B] p-4">
            <p className="text-xs text-zinc-500">In Development</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-amber-400">
              {devCount}
            </p>
          </div>
        </div>

        {/* Tip line */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-400 sm:text-sm">
            Click any status pill to update your live site instantly — no rebuild required.
          </p>

          {confirmReset ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-amber-300">
                Reset to the original 9 projects?
              </span>
              <button
                type="button"
                disabled={busyId === "__reset__"}
                onClick={handleResetDefaults}
                className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400 disabled:opacity-60"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-zinc-700 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>
          )}
        </div>

        {/* Projects List */}
        {loadingProjects ? (
          <div className="mt-12 flex items-center justify-center py-12 text-zinc-400">
            <Loader2 className="h-6 w-6 animate-spin text-emerald-400" />
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {projects.map((project, index) => {
              const isBusy = busyId === project.id;
              const categoryLabel =
                CATEGORY_OPTIONS.find((c) => c.id === project.category)?.label
                  .en ?? project.category;

              return (
                <div
                  key={project.id}
                  id={`admin-row-${project.id}`}
                  className="flex flex-col gap-4 rounded-2xl border border-zinc-800/90 bg-[#18181B] p-4 transition-colors hover:border-zinc-700 lg:flex-row lg:items-center lg:justify-between"
                >
                  {/* Left: thumbnail + identity */}
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="relative flex h-14 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={project.title.en}
                        className={`h-full w-full ${
                          project.deviceType === "mobile"
                            ? "object-contain p-0.5"
                            : "object-cover object-top"
                        }`}
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="truncate text-sm font-semibold text-white sm:text-base">
                          {project.title.en}
                        </h2>
                        <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                          {categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                          {project.deviceType === "mobile" ? (
                            <Smartphone className="h-2.5 w-2.5" />
                          ) : (
                            <Monitor className="h-2.5 w-2.5" />
                          )}
                          {project.deviceType}
                        </span>
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-zinc-500">
                        <span dir="rtl">{project.title.ar}</span>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 truncate text-emerald-400/80 hover:text-emerald-300"
                        >
                          <span className="truncate max-w-[220px]">
                            {project.url.replace(/^https?:\/\//, "")}
                          </span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right: 1-click status switcher + actions */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0 lg:flex-nowrap lg:justify-end">
                    {/* Status segmented pills */}
                    <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950/70 p-1">
                      {STATUS_LIST.map((statusOption) => {
                        const active = project.status === statusOption;
                        const cfg = STATUS_CONFIG[statusOption];
                        return (
                          <button
                            key={statusOption}
                            type="button"
                            id={`admin-status-${project.id}-${statusOption}`}
                            disabled={isBusy}
                            onClick={() =>
                              handleQuickStatus(project.id, statusOption)
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-all disabled:opacity-60 ${
                              active
                                ? `${cfg.badgeClass}`
                                : "border border-transparent text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                active ? cfg.dotClass : "bg-zinc-600"
                              }`}
                            />
                            <span>{cfg.label.en}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Row controls */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={index === 0 || isBusy}
                        onClick={() => handleMove(index, -1)}
                        title="Move up"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600 hover:text-white disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={index === projects.length - 1 || isBusy}
                        onClick={() => handleMove(index, 1)}
                        title="Move down"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600 hover:text-white disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        id={`admin-edit-${project.id}`}
                        disabled={isBusy}
                        onClick={() => {
                          setEditorError(null);
                          setEditorState({ project, isNew: false });
                        }}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 text-xs font-medium text-zinc-200 hover:border-zinc-500 hover:text-white disabled:opacity-50"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>

                      {confirmDeleteId === project.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDelete(project.id)}
                            className="inline-flex h-8 items-center rounded-lg bg-red-500 px-2.5 text-xs font-semibold text-white hover:bg-red-400"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="inline-flex h-8 items-center rounded-lg border border-zinc-700 px-2 text-xs text-zinc-300 hover:bg-zinc-800"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(project.id)}
                          title="Delete project"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-500 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300 disabled:opacity-40"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Editor Modal */}
      {editorState ? (
        <ProjectEditorModal
          initial={editorState.project}
          isNew={editorState.isNew}
          saving={editorSaving}
          error={editorError}
          onCancel={() => setEditorState(null)}
          onSave={handleSaveEditor}
        />
      ) : null}

      {/* Toast Notification */}
      {toast ? (
        <div
          role="status"
          className={`fixed bottom-5 end-5 z-50 inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-2xl backdrop-blur-md sm:text-sm ${
            toast.type === "success"
              ? "border-emerald-500/35 bg-zinc-950/90 text-emerald-300"
              : "border-red-500/35 bg-zinc-950/90 text-red-300"
          }`}
        >
          {toast.type === "success" ? (
            <Check className="h-4 w-4" />
          ) : (
            <X className="h-4 w-4" />
          )}
          <span>{toast.text}</span>
        </div>
      ) : null}
    </div>
  );
}
