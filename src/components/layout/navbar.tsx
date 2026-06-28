"use client";

import { Download, Menu, TerminalSquare, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navItems, siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(navItems.map((item) => item.href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-border bg-background/80 px-4 py-2.5 backdrop-blur-md sm:px-5">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-surface-2 text-accent">
            <TerminalSquare className="h-4 w-4" />
          </span>
          {siteConfig.handle}
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 rounded-full border border-border bg-surface/60 p-1 lg:flex">
          {navItems.map((item) => {
            const active = activeId === item.href;
            return (
              <li key={item.href}>
                <a
                  href={`#${item.href}`}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors",
                    active
                      ? "bg-surface-2 text-foreground"
                      : "text-muted hover:text-foreground",
                  )}
                >
                  <span className="font-mono text-[0.65rem] text-accent">
                    {item.index}
                  </span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            href={siteConfig.cv}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="hidden h-9 px-4 sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            CV
          </Button>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-background/95 p-2 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={`#${item.href}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  <span className="font-mono text-xs text-accent">
                    {item.index}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="p-2">
              <Button
                href={siteConfig.cv}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full"
              >
                <Download className="h-4 w-4" />
                CV
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
