import { cva, type VariantProps } from "class-variance-authority";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const sheetVariants = cva("fixed z-50 h-full bg-[linear-gradient(180deg,rgba(255,255,255,0.99),rgba(245,240,232,0.97))]", {
  variants: {
    side: {
      right:
        "right-0 top-0 w-[min(96vw,520px)] rounded-l-[32px] border-l border-white/70 p-6 data-[state=closed]:animate-[slide-out-right_180ms_ease-in] data-[state=open]:animate-[slide-in-right_220ms_cubic-bezier(0.16,1,0.3,1)]",
      left:
        "left-0 top-0 w-[min(96vw,520px)] rounded-r-[32px] border-r border-white/70 p-6 data-[state=closed]:animate-[slide-out-left_180ms_ease-in] data-[state=open]:animate-[slide-in-left_220ms_cubic-bezier(0.16,1,0.3,1)]",
    },
  },
  defaultVariants: {
    side: "right",
  },
});

export const Sheet = Dialog;
export const SheetTrigger = DialogTrigger;
export const SheetClose = DialogClose;
export const SheetHeader = DialogHeader;
export const SheetTitle = DialogTitle;
export const SheetDescription = DialogDescription;

export function SheetContent({
  className,
  side,
  ...props
}: React.ComponentProps<typeof DialogContent> & VariantProps<typeof sheetVariants>) {
  return (
    <DialogContent
      className={cn(
        "left-auto top-auto m-0 h-full max-h-none -translate-x-0 -translate-y-0 rounded-none border-none shadow-[0_32px_100px_-30px_rgba(16,24,50,0.55)]",
        sheetVariants({ side }),
        className,
      )}
      {...props}
    />
  );
}
