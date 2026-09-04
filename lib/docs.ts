import fs from "fs";
import path from "path";

const DOCS_DIR = path.join(process.cwd(), "content", "docs");

// Module-level cache: populated on first call, reused for the life of the
// server process. Docs only change on redeploy, so there's no invalidation.
let cachedDocs: string | null = null;

function loadDocs(): string {
  const files = fs
    .readdirSync(DOCS_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort();

  return files
    .map((file) => {
      const id = path.basename(file, ".md");
      const contents = fs.readFileSync(path.join(DOCS_DIR, file), "utf-8").trim();
      return `<doc id="${id}">\n${contents}\n</doc>`;
    })
    .join("\n\n");
}

// Returns all docs concatenated into one string, each wrapped in
// <doc id="..."> tags. Reads from disk once and caches in memory.
export function getDocs(): string {
  if (cachedDocs === null) {
    cachedDocs = loadDocs();
  }
  return cachedDocs;
}
