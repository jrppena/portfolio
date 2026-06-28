import { ArrowUp, TerminalSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-sm font-semibold"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-surface-2 text-accent">
            <TerminalSquare className="h-4 w-4" />
          </span>
          {siteConfig.name}
          <span className="font-mono text-xs text-faint">© 2026</span>
        </a>

        <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-wider text-faint">
          <span>Built with Next.js · Tailwind · TypeScript</span>
          <a
            href="#home"
            className="flex items-center gap-1 text-muted transition-colors hover:text-foreground"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
