export type RepoStats = {
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
  htmlUrl: string;
  homepage: string | null;
};

type RepoResponse = {
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
  html_url: string;
  homepage: string | null;
};

/** Public repo stats, or null when GitHub is unreachable, rate-limited or the repo is missing. */
export async function getRepoStats(fullName: string): Promise<RepoStats | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(`https://api.github.com/repos/${fullName}`, { headers });
    if (!res.ok) {
      console.error(`GitHub stats for ${fullName} failed: HTTP ${res.status}`);
      return null;
    }
    const repo = (await res.json()) as RepoResponse;
    return {
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      pushedAt: repo.pushed_at,
      htmlUrl: repo.html_url,
      homepage: repo.homepage || null,
    };
  } catch (error) {
    console.error(`GitHub stats for ${fullName} failed:`, error);
    return null;
  }
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  Go: "#00ADD8",
};

export function languageColor(lang: string | null): string {
  return (lang && LANGUAGE_COLORS[lang]) || "var(--muted-foreground)";
}

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 60 * 60],
  ["month", 30 * 24 * 60 * 60],
  ["week", 7 * 24 * 60 * 60],
  ["day", 24 * 60 * 60],
  ["hour", 60 * 60],
  ["minute", 60],
];

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/** "3 weeks ago", "yesterday", "now": the largest whole unit from years down to minutes. */
export function timeAgo(iso: string): string {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) {
      return relative.format(Math.trunc(seconds / size), unit);
    }
  }
  return relative.format(0, "minute");
}
