import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImageSlider } from "@/components/ui/image-slider";
import { MonoTag } from "@/components/ui/pill";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { featuredProject as p } from "@/data/projects";

export function FeaturedCaseStudy() {
  return (
    <Section id="featured" className="border-t border-border">
      {/* Eyebrow */}
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">[ 02 ]</span> Featured Case Study
        </span>
        <span className="h-px flex-1 bg-border" />
        <span className="font-mono text-xs uppercase tracking-wider text-faint">
          {p.period}
        </span>
      </div>

      {/* Hero card */}
      <Reveal className="mt-8 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface to-surface-2">
        <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge dot>{p.status}</Badge>
            <h2 className="mt-6 font-display text-6xl font-bold tracking-tight sm:text-7xl">
              {p.name}
              <span className="text-accent">.</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-muted">{p.tagline}</p>
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl border border-border sm:h-80">
            <ImageSlider
              images={p.images ?? []}
              alt={`${p.name} product screenshot`}
              placeholderLabel="Add a product screenshot"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>
        </div>
      </Reveal>

      {/* Summary + stats + tags */}
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <p className="text-base leading-relaxed text-muted">{p.summary}</p>

          <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-border sm:grid-cols-4">
            {p.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`bg-surface px-4 py-5 ${
                  i < p.stats.length - 1 ? "border-r border-border" : ""
                } ${i < 2 ? "border-b border-border sm:border-b-0" : ""}`}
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

          <div className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <MonoTag key={tag}>{tag}</MonoTag>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={p.links[0].href} target="_blank" rel="noopener noreferrer" variant="primary">
              {p.links[0].label}
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            {p.links[1] && (
              <Button href={p.links[1].href} variant="secondary">
                {p.links[1].label}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </Reveal>

        {/* Problem / Approach / Outcome */}
        <Reveal delay={120} className="space-y-px overflow-hidden rounded-2xl border border-border bg-border">
          {[
            { n: "01", label: "The Problem", body: p.problem },
            { n: "02", label: "The Approach", body: p.approach },
            { n: "03", label: "The Outcome", body: p.outcome },
          ].map((block) => (
            <div key={block.n} className="bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                {block.n} / {block.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {block.body}
              </p>
            </div>
          ))}
        </Reveal>
      </div>

      {/* Feature grid */}
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {p.features.map(({ icon: Icon, title, description }, i) => (
          <Reveal
            key={title}
            delay={(i % 3) * 80}
            className="bg-background p-6"
          >
            <Icon className="h-5 w-5 text-accent" />
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {description}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
