import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "@/lib/utils";

export const Avatar = AvatarPrimitive.Root;

export const AvatarImage = AvatarPrimitive.Image;

export const AvatarFallback = ({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) => (
  <AvatarPrimitive.Fallback
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-brand text-xs font-bold uppercase tracking-[0.18em] text-white",
      className,
    )}
    {...props}
  />
);
