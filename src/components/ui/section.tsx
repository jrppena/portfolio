import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: string;
}

/** Full-width section with a centered max-width container and vertical rhythm. */
export function Section({ id, className, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 px-6 py-20 sm:py-28", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

interface SectionLabelProps {
  index: string;
  children: React.ReactNode;
  className?: string;
}

/** "[ 02 ] FEATURED CASE STUDY" eyebrow label. */
export function SectionLabel({ index, children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted",
        className,
      )}
    >
      <span className="text-accent">[ {index} ]</span>
      <span>{children}</span>
    </p>
  );
}

interface SectionHeadingProps {
  light: string;
  muted: string;
  className?: string;
}

/** Two-line display heading: solid foreground line + faint second line. */
export function SectionHeading({ light, muted, className }: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        "font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl",
        className,
      )}
    >
      <span className="block text-foreground">{light}</span>
      <span className="block text-foreground/25">{muted}</span>
    </h2>
  );
}
