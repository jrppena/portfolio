import { ArrowUpRight } from "lucide-react";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { ImageSlider } from "@/components/ui/image-slider";
import { MonoTag } from "@/components/ui/pill";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { otherProjects } from "@/data/projects";

export function SelectedWork() {
  return (
    <Section id="work" className="border-t border-border">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-accent">[ 03 ]</span> Selected Work
          </p>
          <SectionHeading
            className="mt-5"
            light="Other things"
            muted="I've shipped."
          />
        </div>
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-foreground"
        >
          All on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {otherProjects.map((project, i) => (
          <Reveal key={project.name} delay={i * 100}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col"
            >
              <BrowserFrame
                url={project.domain}
                status={project.status}
                className="flex h-full flex-col transition-colors group-hover:border-accent/40"
              >
                <div className="relative h-56 shrink-0">
                  <ImageSlider
                    images={project.images ?? []}
                    alt={`${project.name} preview`}
                    placeholderLabel={`Add ${project.name} preview`}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-border p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {project.name}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-faint transition-colors group-hover:text-accent" />
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <MonoTag key={tag}>{tag}</MonoTag>
                    ))}
                  </div>
                </div>
              </BrowserFrame>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
