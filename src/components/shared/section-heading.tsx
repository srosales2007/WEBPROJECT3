import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

export function SectionHeading({
  eyebrow,
  title,
  detail,
  action,
}: {
  eyebrow: string;
  title: string;
  detail: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <Badge variant="neutral">{eyebrow}</Badge>
        <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.06em] text-ink">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{detail}</p>
      </div>
      {action}
    </div>
  );
}
