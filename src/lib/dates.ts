import { execFileSync } from "node:child_process";

let historyReliable: boolean | undefined;

// A shallow clone reports the one fetched commit as the last change for every file,
// so its dates are not the real edit history. Skip git unless the clone is complete.
function hasReliableGitHistory(): boolean {
  if (historyReliable !== undefined) return historyReliable;
  try {
    const shallow = execFileSync("git", ["rev-parse", "--is-shallow-repository"], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    historyReliable = shallow === "false";
  } catch {
    historyReliable = false;
  }
  return historyReliable;
}

// Last commit that added or edited the file. Pure renames are ignored so a folder
// move does not look like a content update. Undefined when git history is unavailable.
export function gitContentModified(filePath: string): Date | undefined {
  if (!hasReliableGitHistory()) return undefined;
  try {
    const iso = execFileSync(
      "git",
      ["log", "--follow", "--diff-filter=AM", "-1", "--format=%cI", "--", filePath],
      {
        cwd: process.cwd(),
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      },
    ).trim();
    if (!iso) return undefined;
    const date = new Date(iso);
    return Number.isNaN(date.valueOf()) ? undefined : date;
  } catch {
    return undefined;
  }
}

// Explicit frontmatter wins. Otherwise the last content commit, when that is after
// publication. Always returns a valid date at or after `published`.
export function resolveModifiedDate(published: Date, explicit?: Date, filePath?: string): Date {
  if (explicit && !Number.isNaN(explicit.valueOf())) {
    return explicit.getTime() >= published.getTime() ? explicit : published;
  }
  const gitDate = filePath ? gitContentModified(filePath) : undefined;
  if (gitDate && gitDate.getTime() > published.getTime()) return gitDate;
  return published;
}

export function isLaterUtcDay(modified: Date, published: Date): boolean {
  return modified.toISOString().slice(0, 10) > published.toISOString().slice(0, 10);
}
