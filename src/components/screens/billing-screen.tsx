"use client";

import { Download, Receipt, Sparkles } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { WindowPanel } from "@/components/shared/window-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { planTiers } from "@/data/demo-data";
import { useWorkspace } from "@/components/workspace/workspace-context";

export function BillingScreen() {
  const { openBilling } = useWorkspace();

  return (
    <div className="space-y-4 pb-10">
      <SectionHeading
        action={
          <Button onClick={openBilling}>
            <Sparkles className="h-4 w-4" />
            Compare plans
          </Button>
        }
        detail="Billing stays productized too: usage pressure, invoices, and upgrade paths all live in structured cards and tables instead of a dead settings page."
        eyebrow="Billing"
        title="Plans, seats, and usage with a premium upgrade flow."
      />

      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <WindowPanel
          actions={<Badge variant="brand">Current plan</Badge>}
          badge={<Badge variant="accent">Orbit</Badge>}
          subtitle="Track seat pressure and automation volume before finance asks for it."
          title="Workspace posture"
          tone="brand"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Seats in use", "18 / 20", 90],
              ["Automation credits", "82%", 82],
              ["Storage", "64%", 64],
            ].map(([label, value, progress]) => (
              <div className="rounded-[24px] border border-white/70 bg-white/76 p-4" key={label}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {label}
                </p>
                <p className="mt-2 font-display text-3xl font-semibold tracking-[-0.06em] text-ink">
                  {value}
                </p>
                <Progress className="mt-4" value={Number(progress)} />
              </div>
            ))}
          </div>
        </WindowPanel>

        <WindowPanel
          actions={<Badge variant="neutral">Invoices</Badge>}
          badge={<Badge variant="brand">History</Badge>}
          subtitle="Recent billing events and downloadable invoice records."
          title="Invoice stream"
        >
          <div className="overflow-hidden rounded-[24px] border border-border">
            <div className="grid grid-cols-[1fr_0.8fr_0.7fr_0.6fr] bg-white/70 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              <span>Invoice</span>
              <span>Date</span>
              <span>Amount</span>
              <span>Open</span>
            </div>
            {[
              ["AST-2026-031", "Mar 1", "$4,800", "PDF"],
              ["AST-2026-020", "Feb 1", "$4,800", "PDF"],
              ["AST-2026-011", "Jan 1", "$4,200", "PDF"],
            ].map(([invoice, date, amount, action]) => (
              <button
                className="grid w-full grid-cols-[1fr_0.8fr_0.7fr_0.6fr] border-t border-border bg-white/84 px-4 py-3 text-left text-sm text-ink transition hover:bg-brand/6"
                key={invoice}
                onClick={openBilling}
                type="button"
              >
                <span className="font-medium">{invoice}</span>
                <span>{date}</span>
                <span>{amount}</span>
                <span className="inline-flex items-center gap-2 text-muted">
                  {action}
                  <Download className="h-4 w-4" />
                </span>
              </button>
            ))}
          </div>
        </WindowPanel>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        {planTiers.map((plan) => (
          <WindowPanel
            badge={<Badge variant={plan.featured ? "accent" : "neutral"}>{plan.name}</Badge>}
            className={plan.featured ? "border-brand/18 shadow-[0_22px_80px_-42px_rgba(41,83,255,0.45)]" : ""}
            key={plan.id}
            subtitle={plan.description}
            title={plan.price}
          >
            <div className="space-y-3">
              {plan.features.map((feature) => (
                <div className="rounded-[18px] border border-border bg-white/82 px-4 py-3 text-sm text-muted" key={feature}>
                  {feature}
                </div>
              ))}
            </div>
            <Button className="mt-5 w-full" onClick={openBilling} variant={plan.featured ? "default" : "secondary"}>
              <Receipt className="h-4 w-4" />
              {plan.cta}
            </Button>
          </WindowPanel>
        ))}
      </div>
    </div>
  );
}
