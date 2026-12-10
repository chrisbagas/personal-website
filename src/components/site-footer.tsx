import { cacheLife } from "next/cache";
import { profile } from "@/data/profile";

export async function SiteFooter() {
  "use cache";
  cacheLife("days");
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 font-mono text-xs text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Designed with Stitch · Built with Next.js</p>
      </div>
    </footer>
  );
}
