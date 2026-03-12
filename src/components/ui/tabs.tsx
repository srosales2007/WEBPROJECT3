import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;

export const TabsList = ({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List
    className={cn(
      "inline-flex h-11 items-center gap-1 rounded-[18px] border border-border bg-white/72 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]",
      className,
    )}
    {...props}
  />
);

export const TabsTrigger = ({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) => (
  <TabsPrimitive.Trigger
    className={cn(
      "inline-flex min-w-[92px] items-center justify-center rounded-[14px] px-3 py-2 text-sm font-medium text-muted transition data-[state=active]:bg-ink data-[state=active]:text-white data-[state=active]:shadow-[0_14px_32px_-24px_rgba(10,11,17,0.9)]",
      className,
    )}
    {...props}
  />
);

export const TabsContent = TabsPrimitive.Content;
