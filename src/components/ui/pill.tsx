import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Rounded tag chip used for skills and tech stacks. */
export function Pill({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted transition-colors hover:border-accent/50 hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** Small uppercase mono tag used in timelines / case-study tech lists. */
export function MonoTag({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-muted",
        className,
      )}
      {...props}
    />
  );
}
