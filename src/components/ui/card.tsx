import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-border bg-white/80 shadow-[0_24px_80px_-44px_rgba(19,27,51,0.35)] backdrop-blur-sm",
        className,
      )}
      {...props}
    />
  );
}
