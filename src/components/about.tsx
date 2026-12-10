import { profile, skills } from "@/data/profile";
import { Chip } from "./chip";

export function About() {
  return (
    <section id="about" className="border-t border-border py-20 md:py-28">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent">About</p>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            Turning raw operational data into dependable systems.
          </h2>
          <p className="leading-relaxed text-muted-foreground">{profile.about}</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
          {skills.map((group) => (
            <div key={group.group} className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-accent">
                {group.group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
