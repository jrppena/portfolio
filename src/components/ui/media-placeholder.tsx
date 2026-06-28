import { ImageIcon } from "lucide-react";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface MediaPlaceholderProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
  /** Suggested file path the user should drop a real asset into. */
  path?: string;
}

/**
 * Styled placeholder shown wherever a real screenshot/photo will go.
 * Lets the site build and look intentional before assets are supplied.
 */
export function MediaPlaceholder({
  label = "Add a screenshot",
  path,
  className,
  ...props
}: MediaPlaceholderProps) {
  return (
    <div
      className={cn(
        "bg-grid flex h-full w-full flex-col items-center justify-center gap-3 bg-surface-2 text-center",
        className,
      )}
      {...props}
    >
      <ImageIcon className="h-7 w-7 text-faint" />
      <div className="space-y-1 px-4">
        <p className="text-sm text-muted">{label}</p>
        {path && <p className="font-mono text-[0.65rem] text-faint">{path}</p>}
      </div>
    </div>
  );
}
