import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
  {
    variants: {
      variant: {
        neutral: "border-border bg-white/80 text-muted",
        brand: "border-brand/20 bg-brand/10 text-brand-strong",
        accent: "border-accent/20 bg-accent/12 text-[#d1531f]",
        lime: "border-acid/30 bg-acid/16 text-[#647a0d]",
        ink: "border-transparent bg-ink text-white",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

type BadgeProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
