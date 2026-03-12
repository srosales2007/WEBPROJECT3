import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[16px] border text-sm font-semibold tracking-[-0.02em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-brand text-white shadow-[0_18px_40px_-22px_rgba(32,77,255,0.8)] hover:-translate-y-0.5 hover:bg-brand-strong",
        secondary:
          "border-border bg-white/75 text-ink shadow-[0_10px_28px_-20px_rgba(16,23,42,0.45)] hover:-translate-y-0.5 hover:border-brand/30 hover:bg-white",
        ghost: "border-transparent bg-transparent text-muted hover:bg-white/60 hover:text-ink",
        accent:
          "border-transparent bg-accent text-black shadow-[0_16px_30px_-20px_rgba(255,126,58,0.75)] hover:-translate-y-0.5 hover:bg-[#ff8f55]",
        outline: "border-border bg-transparent text-ink hover:border-brand/30 hover:bg-brand/6",
        ink: "border-black/10 bg-ink text-white shadow-[0_14px_32px_-22px_rgba(10,11,17,0.8)] hover:-translate-y-0.5 hover:bg-black",
      },
      size: {
        sm: "h-9 px-3.5",
        md: "h-10 px-[18px]",
        lg: "h-12 px-5.5",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
