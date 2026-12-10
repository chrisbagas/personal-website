import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { links, profile } from "@/data/profile";
import { GitHubIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" className="relative pt-20 pb-24 md:pt-28 md:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 h-[300px] w-full max-w-[500px] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl"
      />
      <div className="animate-fade-up relative flex flex-col items-start gap-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Image
            src={profile.photo}
            alt={profile.name}
            width={112}
            height={112}
            priority
            className="size-20 rounded-full border border-border object-cover sm:size-28"
          />
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent">
              {profile.role}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="size-3.5" aria-hidden="true" />
              {profile.location}
            </p>
          </div>
        </div>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {profile.tagline}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
          >
            Get in touch
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-card"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>
        </div>
        <dl className="grid w-full grid-cols-1 gap-4 pt-6 sm:grid-cols-3">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50"
            >
              <dt className="mt-1 font-mono text-xs text-muted-foreground">{stat.label}</dt>
              <dd className="text-2xl font-semibold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
