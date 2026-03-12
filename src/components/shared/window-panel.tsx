import type { HTMLAttributes, ReactNode } from "react";

import { MoreHorizontal } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function WindowPanel({
  title,
  subtitle,
  badge,
  actions,
  className,
  children,
  tone = "default",
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  actions?: ReactNode;
  tone?: "default" | "brand" | "ink";
}) {
  return (
    <Card
      className={cn(
        "overflow-hidden",
        tone === "brand" &&
          "bg-[linear-gradient(180deg,rgba(41,83,255,0.1),rgba(255,255,255,0.92))]",
        tone === "ink" &&
          "border-black/10 bg-[linear-gradient(180deg,rgba(17,19,26,0.96),rgba(38,44,58,0.92))] text-white",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex items-center justify-between border-b px-5 py-4",
          tone === "ink" ? "border-white/10 bg-white/4" : "border-border bg-white/52",
        )}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff7e3a]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2953ff]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#b7ff4c]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p
                className={cn(
                  "font-display text-lg font-semibold tracking-[-0.05em]",
                  tone === "ink" ? "text-white" : "text-ink",
                )}
              >
                {title}
              </p>
              {badge ?? null}
            </div>
            {subtitle ? (
              <p
                className={cn(
                  "mt-1 text-sm",
                  tone === "ink" ? "text-white/64" : "text-muted",
                )}
              >
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {actions ?? <Badge variant={tone === "ink" ? "neutral" : "brand"}>Module</Badge>}
          <button
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full border transition",
              tone === "ink"
                ? "border-white/10 bg-white/6 text-white/70 hover:text-white"
                : "border-border bg-white/70 text-muted hover:text-ink",
            )}
            type="button"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="p-5">{children}</div>
    </Card>
  );
}
