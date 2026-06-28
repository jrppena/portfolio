import { MonoTag } from "@/components/ui/pill";
import { experience } from "@/data/experience";
import type { ExperienceEntry } from "@/types";

interface ExperienceTimelineProps {
  entries?: ExperienceEntry[];
}

export function ExperienceTimeline({ entries = experience }: ExperienceTimelineProps) {
  return (
    <div className="relative">
      {entries.map((entry, i) => (
        <div
          key={`${entry.role}-${entry.org}`}
          className="grid gap-4 border-t border-border py-8 sm:grid-cols-[160px_1fr] sm:gap-8"
        >
          {/* Date rail */}
          <div className="flex items-start gap-3">
            <span className="hidden font-mono text-[0.65rem] uppercase leading-relaxed tracking-wider text-faint sm:block">
              {entry.period}
            </span>
            <span className="relative mt-1.5 hidden h-2 w-2 shrink-0 rounded-full bg-accent sm:block">
              {i === 0 && (
                <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
              )}
            </span>
          </div>

          {/* Content */}
          <div>
            <span className="font-mono text-[0.65rem] uppercase tracking-wider text-faint sm:hidden">
              {entry.period}
            </span>
            <h3 className="font-display text-xl font-semibold text-foreground">
              {entry.role}
            </h3>
            <p className="mt-0.5 font-mono text-sm text-accent">{entry.org}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              {entry.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <MonoTag key={tag}>{tag}</MonoTag>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
