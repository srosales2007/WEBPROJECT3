import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

export function BrandMark({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex h-11 w-11 items-center justify-center rounded-[16px] border border-white/70 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.95),rgba(54,102,255,0.18))] shadow-[0_14px_36px_-18px_rgba(32,77,255,0.55)]">
        <div className="absolute inset-1 rounded-[12px] border border-brand/20 bg-brand/10" />
        <Sparkles className="relative h-5 w-5 text-brand-strong" />
      </div>
      <div className="leading-none">
        <div className="font-display text-[0.72rem] font-bold uppercase tracking-[0.42em] text-muted">
          Premium workspace
        </div>
        <div className="flex items-end gap-1">
          <span className="font-display text-[1.45rem] font-bold tracking-[-0.08em] text-ink">
            ASTRA
          </span>
          <span className="rounded-full bg-ink px-2 py-1 font-mono text-[0.58rem] font-bold uppercase tracking-[0.28em] text-white">
            CTRL
          </span>
          {!compact ? (
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-brand-strong">
              OS
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
