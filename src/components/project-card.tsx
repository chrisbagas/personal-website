import { ExternalLink, Star } from "lucide-react";
import type { Project } from "@/data/profile";
import { languageColor, timeAgo, type RepoStats } from "@/lib/github";

export function ProjectCard({ project, stats }: { project: Project; stats: RepoStats | null }) {
  const codeUrl = stats?.htmlUrl ?? `https://github.com/${project.repo}`;
  return (
    <article className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50">
      <div>
        <h3 className="mb-2 text-lg font-semibold">{project.title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="mb-5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-muted-foreground marker:text-border">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <ul aria-label="Tags" className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        {stats ? (
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground">
            {stats.language && (
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: languageColor(stats.language) }}
                />
                {stats.language}
              </span>
            )}
            <span className="inline-flex items-center gap-1" title="GitHub stars">
              <Star className="size-3.5" aria-hidden="true" />
              {stats.stars}
              <span className="sr-only">stars</span>
            </span>
            <span>Updated {timeAgo(stats.pushedAt)}</span>
          </div>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-4 font-mono text-xs">
          {stats?.homepage && (
            <a
              href={stats.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent hover:underline"
            >
              Live
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>
          )}
          <a
            href={codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-accent hover:underline"
          >
            View code
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
