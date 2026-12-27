import fs from "node:fs";
import path from "node:path";
import { PortfolioClient } from "@/components/PortfolioClient";

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

function getAvailableProjectImages(): string[] {
  try {
    const dir = path.join(process.cwd(), "public", "projects");
    if (!fs.existsSync(dir)) return [];

    return fs
      .readdirSync(dir)
      .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
      .map((file) => `/projects/${file}`);
  } catch {
    return [];
  }
}

export default function HomePage() {
  const availableImages = getAvailableProjectImages();
  return <PortfolioClient availableImages={availableImages} />;
}
