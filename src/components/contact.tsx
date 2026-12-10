import { Mail } from "lucide-react";
import { links } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./icons";

const iconLink =
  "rounded-lg border border-border p-2.5 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground";

export function Contact() {
  return (
    <section id="contact" className="border-t border-border py-20 md:py-28">
      <div className="max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">Contact</p>
        <h2 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Let&apos;s work together
        </h2>
        <p className="mb-8 leading-relaxed text-muted-foreground">
          Open to data engineering and analytics roles and collaborations. The fastest way to reach
          me is email or WhatsApp.
        </p>
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <a
            href={links.emailHref}
            className="flex items-center gap-4 rounded-xl bg-accent px-6 py-4 text-accent-foreground transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
          >
            <Mail className="size-5 shrink-0" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block font-medium">Email me</span>
              <span className="block truncate font-mono text-xs opacity-80">{links.email}</span>
            </span>
          </a>
          <a
            href={links.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-xl border border-border px-6 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-card"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            <span className="min-w-0">
              <span className="block font-medium">WhatsApp</span>
              <span className="block font-mono text-xs text-muted-foreground">
                {links.whatsappDisplay}
              </span>
            </span>
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={iconLink}
          >
            <LinkedInIcon className="size-4" />
          </a>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={iconLink}
          >
            <GitHubIcon className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
