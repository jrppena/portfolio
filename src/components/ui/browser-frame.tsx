import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BrowserFrameProps extends HTMLAttributes<HTMLDivElement> {
  url: string;
  status?: string;
}

/** macOS-style browser chrome wrapping a project preview. */
export function BrowserFrame({
  url,
  status,
  className,
  children,
  ...props
}: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-surface",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-3 border-b border-border bg-surface-2 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-faint/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-faint/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-faint/40" />
        </div>
        <span className="flex-1 truncate text-center font-mono text-xs text-faint">
          {url}
        </span>
        {status && (
          <span className="font-mono text-[0.65rem] uppercase tracking-wider text-accent">
            {status}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
