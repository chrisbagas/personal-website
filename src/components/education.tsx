import { education } from "@/data/profile";
import { Section } from "./section";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & training">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {education.map((item) => (
          <div
            key={item.school}
            className="rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50"
          >
            <div className="mb-2 flex items-start justify-between gap-4">
              <h3 className="text-base font-semibold">{item.school}</h3>
              <span className="shrink-0 font-mono text-xs text-muted-foreground">
                {item.start} — {item.end}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{item.degree}</p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
              <span>{item.location}</span>
              {item.detail && <span className="text-accent">{item.detail}</span>}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
