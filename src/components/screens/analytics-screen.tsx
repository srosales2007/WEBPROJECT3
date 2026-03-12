"use client";

import { CalendarRange, Download, Filter, MoveUpRight, SlidersHorizontal } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

import { SectionHeading } from "@/components/shared/section-heading";
import { WindowPanel } from "@/components/shared/window-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { performanceData, sourceData } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

const PerformanceChart = dynamic(
  () =>
    import("@/components/charts/performance-chart").then(
      (module) => module.PerformanceChart,
    ),
  {
    ssr: false,
    loading: () => <div className="h-[280px] w-full rounded-[22px] bg-brand/6" />,
  },
);

const SourceDonutChart = dynamic(
  () =>
    import("@/components/charts/source-donut-chart").then(
      (module) => module.SourceDonutChart,
    ),
  {
    ssr: false,
    loading: () => <div className="h-[260px] w-full rounded-[22px] bg-brand/6" />,
  },
);

const statViews = [
  { id: "revenue", label: "Revenue", value: "$460K" },
  { id: "pipeline", label: "Pipeline", value: "$408K" },
  { id: "conversions", label: "Conversions", value: "49" },
  { id: "response", label: "Response", value: "89%" },
] as const;

type ViewId = (typeof statViews)[number]["id"];

export function AnalyticsScreen() {
  const [activeView, setActiveView] = useState<ViewId>("revenue");
  const [selectedSource, setSelectedSource] = useState(sourceData[0].label);
  const { openQuickAction } = useWorkspace();

  return (
    <div className="space-y-4 pb-10">
      <SectionHeading
        action={
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => openQuickAction("report")} variant="secondary">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => openQuickAction("report")}>
              Executive report
            </Button>
          </div>
        }
        detail="Analytics is treated as its own product surface, with clickable filters, hoverable charts, and clear visual hierarchy for both operators and leadership."
        eyebrow="Analytics"
        title="Brand-led reporting with real drill-down states."
      />

      <div className="grid gap-4 xl:grid-cols-[1.34fr_0.86fr]">
        <WindowPanel
          actions={
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                <CalendarRange className="h-3.5 w-3.5" />
                Last 90 days
              </button>
              <button className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                <Filter className="h-3.5 w-3.5" />
                Compare
              </button>
            </div>
          }
          badge={<Badge variant="brand">Interactive</Badge>}
          subtitle="Click a KPI to remap the chart instantly and inspect channel lift with hover tooltips."
          title="Signal overview"
        >
          <div className="grid gap-3 md:grid-cols-4">
            {statViews.map((view) => (
              <button
                className={cn(
                  "rounded-[22px] border p-4 text-left transition",
                  activeView === view.id
                    ? "border-brand/18 bg-brand/8 shadow-[0_18px_60px_-40px_rgba(41,83,255,0.5)]"
                    : "border-border bg-white/84 hover:border-brand/16 hover:bg-white",
                )}
                key={view.id}
                onClick={() => setActiveView(view.id)}
                type="button"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {view.label}
                </p>
                <p className="mt-2 font-display text-3xl font-semibold tracking-[-0.06em] text-ink">
                  {view.value}
                </p>
              </button>
            ))}
          </div>
          <div className="mt-4">
            <PerformanceChart data={performanceData} dataKey={activeView} />
          </div>
        </WindowPanel>

        <WindowPanel
          actions={<Badge variant="accent">Sources</Badge>}
          badge={<Badge variant="neutral">Mix</Badge>}
          subtitle="A bright but controlled source breakdown with clear hierarchy and responsive hover detail."
          title="Channel blend"
        >
          <SourceDonutChart data={sourceData} />
          <div className="mt-4 space-y-3">
            {sourceData.map((source) => (
              <button
                className={cn(
                  "flex w-full items-center justify-between rounded-[18px] border px-4 py-3 text-left transition",
                  selectedSource === source.label
                    ? "border-brand/18 bg-brand/8"
                    : "border-border bg-white/84 hover:border-brand/16 hover:bg-white",
                )}
                key={source.label}
                onClick={() => setSelectedSource(source.label)}
                type="button"
              >
                <span className="font-semibold text-ink">{source.label}</span>
                <span className="text-sm text-muted">{source.share}</span>
              </button>
            ))}
          </div>
        </WindowPanel>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.02fr_0.98fr]">
        <WindowPanel
          actions={<Badge variant="lime">Selected source</Badge>}
          badge={<Badge variant="neutral">{selectedSource}</Badge>}
          subtitle="Use click-through rows to move between source narratives and compare performance patterns."
          title="Source drill-down"
        >
          <div className="space-y-3">
            {[
              ["Cost efficiency", "CAC dropped 11% after creative refresh and tighter audience exclusions."],
              ["Volume quality", "Lead intent from referrals remains highest even with lower spend."],
              ["Post-click lift", "Organic sessions are producing the strongest report-view depth."],
            ].map(([title, detail]) => (
              <button
                className="w-full rounded-[22px] border border-border bg-white/84 p-4 text-left transition hover:border-brand/16 hover:bg-white"
                key={title}
                onClick={() => openQuickAction("report")}
                type="button"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-ink">{title}</p>
                  <MoveUpRight className="h-4 w-4 text-muted" />
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
              </button>
            ))}
          </div>
        </WindowPanel>

        <WindowPanel
          actions={<Badge variant="brand">Table</Badge>}
          badge={<Badge variant="neutral">Campaigns</Badge>}
          subtitle="Compact report rows with row-level actions and enough structure to feel operational, not decorative."
          title="Campaign performance"
        >
          <div className="overflow-hidden rounded-[24px] border border-border">
            <div className="grid grid-cols-[1.2fr_0.7fr_0.7fr_0.7fr] bg-white/70 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              <span>Campaign</span>
              <span>Spend</span>
              <span>Lift</span>
              <span>Open</span>
            </div>
            {[
              ["Northline launch pod", "$42K", "+18%", "Report"],
              ["Blue Vale expansion", "$24K", "+12%", "Report"],
              ["Orbit Goods pilot", "$18K", "+21%", "Report"],
            ].map(([campaign, spend, lift, action]) => (
              <button
                className="grid w-full grid-cols-[1.2fr_0.7fr_0.7fr_0.7fr] border-t border-border bg-white/84 px-4 py-3 text-left text-sm text-ink transition hover:bg-brand/6"
                key={campaign}
                onClick={() => openQuickAction("report")}
                type="button"
              >
                <span className="font-medium">{campaign}</span>
                <span>{spend}</span>
                <span className="font-semibold text-brand-strong">{lift}</span>
                <span className="inline-flex items-center gap-2 text-muted">
                  {action}
                  <SlidersHorizontal className="h-4 w-4" />
                </span>
              </button>
            ))}
          </div>
        </WindowPanel>
      </div>
    </div>
  );
}
