"use client";

import { Check, Crown, Sparkles, Zap } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { planTiers } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

export function BillingModal() {
  const { billingOpen, setBillingOpen } = useWorkspace();

  return (
    <Dialog open={billingOpen} onOpenChange={setBillingOpen}>
      <DialogContent className="w-[min(94vw,940px)]">
        <DialogHeader className="max-w-2xl">
          <div className="mb-3 flex items-center gap-2">
            <Badge variant="accent">Plan selector</Badge>
            <Badge variant="ink">Billing</Badge>
          </div>
          <DialogTitle className="text-3xl">Upgrade the workspace without losing its rhythm.</DialogTitle>
          <DialogDescription>
            Compare plans, unlock more automation capacity, and keep the same branded
            operating system for your whole team.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {planTiers.map((plan) => (
            <div
              className={cn(
                "relative overflow-hidden rounded-[28px] border p-5",
                plan.featured
                  ? "border-brand/20 bg-[linear-gradient(180deg,rgba(41,83,255,0.1),rgba(255,255,255,0.95))] shadow-[0_24px_90px_-36px_rgba(41,83,255,0.45)]"
                  : "border-border bg-white/84",
              )}
              key={plan.id}
            >
              <div className="absolute right-4 top-4">
                {plan.featured ? <Badge variant="brand">Recommended</Badge> : null}
              </div>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-white/65 bg-white/90 text-brand-strong">
                  {plan.featured ? <Crown className="h-5 w-5" /> : <Zap className="h-5 w-5" />}
                </div>
                <div>
                  <p className="font-display text-xl font-semibold tracking-[-0.05em] text-ink">
                    {plan.name}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {plan.seats}
                  </p>
                </div>
              </div>
              <p className="text-3xl font-bold tracking-[-0.06em] text-ink">{plan.price}</p>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted">{plan.description}</p>
              <div className="mt-5 space-y-3">
                {plan.features.map((feature) => (
                  <div className="flex items-start gap-3 text-sm text-ink" key={feature}>
                    <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-acid/22 text-[#647a0d]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <Button
                className="mt-6 w-full"
                onClick={() => {
                  toast.success(`${plan.name} is ready`, {
                    description: "A pricing summary has been staged for finance review.",
                  });
                  setBillingOpen(false);
                }}
                variant={plan.featured ? "default" : "secondary"}
              >
                <Sparkles className="h-4 w-4" />
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
