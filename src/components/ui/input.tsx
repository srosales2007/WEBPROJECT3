import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-[16px] border border-border bg-white/75 px-4 text-sm text-ink outline-none transition placeholder:text-muted/75 focus:border-brand/35 focus:bg-white focus:ring-2 focus:ring-brand/20",
        className,
      )}
      {...props}
    />
  );
}
