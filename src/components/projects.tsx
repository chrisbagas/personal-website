import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { links, projects } from "@/data/profile";
import { getRepoStats, type RepoStats } from "@/lib/github";
import { ProjectCard } from "./project-card";
import { Section } from "./section";

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected engineering work">
      <Suspense fallback={<ProjectGrid stats={[]} />}>
        <ProjectGridWithStats />
      </Suspense>
      <div className="mt-8">
        <a
          href={links.githubRepos}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-accent hover:underline"
        >
          More on GitHub →
        </a>
      </div>
    </Section>
  );
}

// Live GitHub stats, cached and regenerated at most hourly (ISR).
async function ProjectGridWithStats() {
  "use cache";
  const stats = await Promise.all(projects.map((p) => getRepoStats(p.repo)));
  // Retry soon after a failed fetch instead of serving cards without stats for an hour.
  if (stats.includes(null)) cacheLife("minutes");
  else cacheLife("hours");
  return <ProjectGrid stats={stats} />;
}

function ProjectGrid({ stats }: { stats: (RepoStats | null)[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project, i) => (
        <ProjectCard key={project.repo} project={project} stats={stats[i] ?? null} />
      ))}
    </div>
  );
}
