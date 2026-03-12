"use client";

import { ArrowUpRight, CircleDollarSign, Filter, Flame, Handshake, Plus } from "lucide-react";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

import { SectionHeading } from "@/components/shared/section-heading";
import { WindowPanel } from "@/components/shared/window-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { deals } from "@/data/demo-data";
import { formatCurrency } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

const PipelineBarChart = dynamic(
  () =>
    import("@/components/charts/pipeline-bar-chart").then(
      (module) => module.PipelineBarChart,
    ),
  {
    ssr: false,
    loading: () => <div className="h-[260px] w-full rounded-[22px] bg-brand/6" />,
  },
);

const priorities = ["All", "High", "Medium", "Low"] as const;

const stages = ["Discovery", "Scope", "Proposal", "Negotiation", "Won"] as const;

export function PipelineScreen() {
  const [priority, setPriority] = useState<(typeof priorities)[number]>("All");
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);
  const { openQuickAction } = useWorkspace();

  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => (priority === "All" ? true : deal.priority === priority));
  }, [priority]);

  const selectedDeal = deals.find((deal) => deal.id === selectedDealId) ?? null;

  return (
    <div className="space-y-4 pb-10">
      <SectionHeading
        action={
          <Button onClick={() => openQuickAction("lead")}>
            <Plus className="h-4 w-4" />
            New opportunity
          </Button>
        }
        detail="This pipeline behaves like a real deal desk: filterable, stage-based, and built so every card can open a deeper close narrative."
        eyebrow="Pipeline"
        title="Kanban motion with pricing and stage intelligence."
      />

      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <WindowPanel
          actions={<Badge variant="brand">$1.35M weighted</Badge>}
          badge={<Badge variant="neutral">Stage chart</Badge>}
          subtitle="Compare value concentration by stage and spot where close motion is stalling."
          title="Stage pressure"
        >
          <PipelineBarChart deals={filteredDeals} />
        </WindowPanel>

        <WindowPanel
          actions={<Badge variant="accent">Filters live</Badge>}
          badge={<Badge variant="neutral">Priority</Badge>}
          subtitle="Refine deal cards instantly with clickable filters and then dive into detail without leaving the board."
          title="Close controls"
        >
          <div className="flex flex-wrap gap-2">
            {priorities.map((item) => (
              <button
                className={`rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                  priority === item
                    ? "border-brand/18 bg-brand text-white"
                    : "border-border bg-white/80 text-muted hover:border-brand/16 hover:text-ink"
                }`}
                key={item}
                onClick={() => setPriority(item)}
                type="button"
              >
                {item}
              </button>
            ))}
            <button
              className="ml-auto inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted"
              type="button"
            >
              <Filter className="h-3.5 w-3.5" />
              Owner: all
            </button>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Hot deals", value: "3", icon: Flame },
              { label: "Proposal value", value: "$686K", icon: CircleDollarSign },
              { label: "Won this month", value: "$486K", icon: Handshake },
            ].map(({ label, value, icon: Icon }) => (
              <button
                className="rounded-[22px] border border-border bg-white/82 p-4 text-left transition hover:border-brand/16 hover:bg-white"
                key={label}
                onClick={() => openQuickAction("report")}
                type="button"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[16px] bg-brand/10 text-brand-strong">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {label}
                </p>
                <p className="mt-1 font-display text-3xl font-semibold tracking-[-0.06em] text-ink">
                  {value}
                </p>
              </button>
            ))}
          </div>
        </WindowPanel>
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        {stages.map((stage) => (
          <WindowPanel
            className="xl:col-span-1"
            key={stage}
            subtitle={`${filteredDeals.filter((deal) => deal.stage === stage).length} deals`}
            title={stage}
          >
            <div className="space-y-3">
              {filteredDeals
                .filter((deal) => deal.stage === stage)
                .map((deal) => (
                  <button
                    className="w-full rounded-[22px] border border-border bg-white/86 p-4 text-left transition hover:-translate-y-1 hover:border-brand/16 hover:bg-white"
                    key={deal.id}
                    onClick={() => setSelectedDealId(deal.id)}
                    type="button"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-ink">{deal.company}</p>
                      <Badge
                        variant={
                          deal.health === "Hot"
                            ? "accent"
                            : deal.health === "Risk"
                              ? "lime"
                              : "brand"
                        }
                      >
                        {deal.health}
                      </Badge>
                    </div>
                    <p className="mt-2 font-display text-xl font-semibold tracking-[-0.05em] text-ink">
                      {deal.name}
                    </p>
                    <p className="mt-3 text-sm text-muted">
                      {formatCurrency(deal.value)} · {deal.owner}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      <span>{deal.closeDate}</span>
                      <span>{deal.winRate}% win rate</span>
                    </div>
                  </button>
                ))}
            </div>
          </WindowPanel>
        ))}
      </div>

      <Sheet open={Boolean(selectedDeal)} onOpenChange={(open) => !open && setSelectedDealId(null)}>
        <SheetContent>
          <SheetHeader>
            <Badge variant="brand">{selectedDeal?.stage}</Badge>
            <SheetTitle className="mt-3">{selectedDeal?.company}</SheetTitle>
            <SheetDescription>{selectedDeal?.name}</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <div className="rounded-[24px] border border-border bg-white/84 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-4xl font-bold tracking-[-0.07em] text-ink">
                  {selectedDeal ? formatCurrency(selectedDeal.value) : "$0"}
                </p>
                <Badge variant="accent">{selectedDeal?.priority}</Badge>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">
                Owner {selectedDeal?.owner} · close target {selectedDeal?.closeDate} · current
                win rate {selectedDeal?.winRate}%
              </p>
            </div>
            <div className="space-y-3">
              {selectedDeal?.notes.map((note) => (
                <div className="rounded-[22px] border border-border bg-white/84 p-4" key={note}>
                  <p className="text-sm leading-7 text-muted">{note}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedDeal?.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  {tag}
                </Badge>
              ))}
            </div>
            <Button className="w-full" onClick={() => openQuickAction("task")}>
              Assign close blocker
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
