import { experience } from "@/data/profile";
import { Chip } from "./chip";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative ml-3 space-y-12 border-l border-border">
        {experience.map((job, i) => (
          <li key={`${job.role}-${job.start}`} className="relative pl-8">
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[6px] size-[11px] rounded-full border-2 border-background ${
                i === 0 ? "bg-accent" : "bg-muted-foreground"
              }`}
            />
            <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="flex flex-wrap items-center gap-2 text-lg font-medium">
                {job.role}
                {job.type && (
                  <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[11px] font-normal text-muted-foreground">
                    {job.type}
                  </span>
                )}
              </h3>
              <span className="shrink-0 font-mono text-xs text-muted-foreground">
                {job.start} — {job.end}
              </span>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              {job.company} <span aria-hidden="true">·</span>{" "}
              <span className="font-mono text-xs">{job.location}</span>
            </p>
            <ul className="mb-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-border">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <ul aria-label="Tech used" className="flex flex-wrap gap-2">
              {job.tech.map((t) => (
                <li key={t}>
                  <Chip>{t}</Chip>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
