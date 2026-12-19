import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig, socialLinks } from "@/config/site";
import { heroStats, profile } from "@/data/profile";
import { featuredProject } from "@/data/projects";

export function Hero() {
  return (
    <section
      id="home"
      className="bg-grid relative scroll-mt-20 px-6 pb-20 pt-32 sm:pt-36"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        {/* Left: copy */}
        <Reveal className="order-2 lg:order-1">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Badge dot>/ {profile.availability}</Badge>
            <span className="font-mono text-xs uppercase tracking-wider text-faint">
              {profile.locationLine}
            </span>
          </div>

          <h1 className="mt-8 font-display text-6xl font-bold leading-[0.92] tracking-tight sm:text-7xl xl:text-8xl">
            {profile.firstName}
            <br />
            <span className="inline-flex items-end">
              {profile.lastName}
              <span className="ml-1 text-accent">.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
            {profile.tagline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#featured" variant="primary" size="lg">
              See {featuredProject.name}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#work" variant="secondary" size="lg">
              All Projects
            </Button>
            <Button
              href={`mailto:${siteConfig.email}`}
              variant="secondary"
              size="lg"
            >
              <Mail className="h-4 w-4" />
              Hire me
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </Reveal>

        {/* Right: portrait + stats */}
        <Reveal delay={120} className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <span className="font-mono text-xs uppercase tracking-wider text-faint">
                {profile.portraitCaption}
              </span>
            </div>
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/portrait.jpg"
                alt={`${profile.firstName} ${profile.lastName}`}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                style={{ objectFit: "cover" }}
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface to-transparent p-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-accent">
                  {"// "}
                  {profile.currentlyLabel}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-foreground">
                  {profile.currentlyValue}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 overflow-hidden rounded-2xl border border-border bg-surface">
            {heroStats.map((stat, i) => (
              <div
                key={stat.label}
                className={
                  i < heroStats.length - 1
                    ? "border-r border-border px-4 py-5 text-center"
                    : "px-4 py-5 text-center"
                }
              >
                <p className="font-display text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-wider text-faint">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
