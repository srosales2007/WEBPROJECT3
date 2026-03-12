"use client";

import { ArrowRight, BrainCircuit, Orbit, Radar, Sparkles, TrendingUp } from "lucide-react";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

import { ScrambleText } from "@/components/brand/scramble-text";
import { ParticleButton } from "@/components/feedback/particle-button";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { activityFeed, dashboardMetrics, performanceData } from "@/data/demo-data";
import { useWorkspace } from "@/components/workspace/workspace-context";
import { cn } from "@/lib/utils";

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

const metricKeyMap = {
  pipeline: "pipeline",
  revenue: "revenue",
  conversions: "conversions",
} as const;

export function DashboardScreen() {
  const [selectedMetric, setSelectedMetric] = useState<(typeof dashboardMetrics)[number] | null>(
    null,
  );
  const [metricView, setMetricView] = useState<keyof typeof metricKeyMap>("revenue");
  const { openQuickAction } = useWorkspace();

  const liveBlocks = useMemo(
    () => [
      {
        title: "Qualification agent",
        detail: "Watching pricing visits, replay heat, and email sentiment for hot leads.",
      },
      {
        title: "Renewal watch",
        detail: "Flagging accounts with declining response speed or unresolved data lag.",
      },
      {
        title: "Forecast lab",
        detail: "Modeling capacity and proposal risk against retained revenue targets.",
      },
    ],
    [],
  );

  return (
    <div className="space-y-4 pb-10">
      <SectionHeading
        action={
          <ParticleButton onClick={() => openQuickAction("report")}>
            Launch board report
          </ParticleButton>
        }
        detail="The dashboard is built like a living command deck: every module opens a detail state, every signal can become a next step, and the whole surface is designed to feel like a polished operating system."
        eyebrow="Overview"
        title="A premium CRM cockpit with a branded pulse."
      />

      <div className="grid gap-4 2xl:grid-cols-[1.3fr_0.9fr]">
        <WindowPanel
          actions={<Badge variant="brand">Mission control</Badge>}
          badge={<Badge variant="accent">Live graph</Badge>}
          className="overflow-hidden"
          subtitle="Brand-forward workspace framing with quick actions, live ops status, and a subtle retro system stack."
          title="ASTRA//CTRL launch surface"
          tone="brand"
        >
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-strong">
                Signal sweep
              </p>
              <h3 className="mt-3 max-w-xl font-display text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[0.94] tracking-[-0.08em] text-ink">
                <ScrambleText text="Turn client motion into a visual operating system." />
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                This view blends executive clarity with creative-tool energy: live revenue,
                agent summaries, quick launches, and a command surface that always feels ready
                for the next click.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={() => openQuickAction("lead")} variant="default">
                  New lead
                </Button>
                <Button onClick={() => openQuickAction("task")} variant="secondary">
                  Open workflow queue
                </Button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {liveBlocks.map((block, index) => {
                const Icon = [Radar, BrainCircuit, Orbit][index];

                return (
                  <button
                    className="rounded-[24px] border border-white/65 bg-white/72 p-4 text-left shadow-[0_20px_60px_-36px_rgba(15,23,42,0.24)] transition hover:-translate-y-1"
                    key={block.title}
                    onClick={() => openQuickAction("report")}
                    type="button"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-[16px] bg-brand/10 text-brand-strong">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-4 font-display text-lg font-semibold tracking-[-0.05em] text-ink">
                      {block.title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">{block.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </WindowPanel>

        <WindowPanel
          actions={<Badge variant="lime">Stable</Badge>}
          badge={<Badge variant="neutral">Today</Badge>}
          subtitle="Fast-glance client and team directives for operators moving between multiple pods."
          title="Shift directives"
        >
          <div className="space-y-3">
            {[
              ["Orbit Goods", "Pilot pricing needs a ceiling before Friday", "High priority"],
              ["Parcel Union", "Fix source tagging before renewal review", "At risk"],
              ["Northline", "Kickoff room is ready for scanner ownership", "Ready"],
            ].map(([title, detail, status]) => (
              <button
                className="w-full rounded-[22px] border border-border bg-white/80 p-4 text-left transition hover:border-brand/18 hover:bg-white"
                key={title}
                onClick={() => openQuickAction("task")}
                type="button"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-ink">{title}</p>
                  <Badge
                    variant={
                      status === "At risk" ? "accent" : status === "Ready" ? "lime" : "brand"
                    }
                  >
                    {status}
                  </Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
              </button>
            ))}
          </div>
        </WindowPanel>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <button
            className={cn(
              "rounded-[28px] border p-5 text-left transition hover:-translate-y-1 hover:shadow-[0_22px_70px_-38px_rgba(15,23,42,0.28)]",
              metric.tone === "brand" &&
                "border-brand/20 bg-[linear-gradient(180deg,rgba(41,83,255,0.12),rgba(255,255,255,0.92))]",
              metric.tone === "accent" &&
                "border-accent/18 bg-[linear-gradient(180deg,rgba(255,126,58,0.08),rgba(255,255,255,0.94))]",
              metric.tone === "slate" &&
                "border-border bg-[linear-gradient(180deg,rgba(151,167,195,0.08),rgba(255,255,255,0.94))]",
              metric.tone === "ink" &&
                "border-black/10 bg-[linear-gradient(180deg,rgba(17,19,26,0.95),rgba(44,50,62,0.92))] text-white",
            )}
            key={metric.id}
            onClick={() => setSelectedMetric(metric)}
            type="button"
          >
            <p
              className={cn(
                "text-[11px] font-semibold uppercase tracking-[0.22em]",
                metric.tone === "ink" ? "text-white/58" : "text-muted",
              )}
            >
              {metric.label}
            </p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="font-display text-3xl font-bold tracking-[-0.07em]">
                {metric.value}
              </p>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
                  metric.tone === "ink"
                    ? "bg-white/10 text-white"
                    : "bg-white/80 text-brand-strong",
                )}
              >
                {metric.delta}
              </span>
            </div>
            <p
              className={cn(
                "mt-3 text-sm leading-6",
                metric.tone === "ink" ? "text-white/72" : "text-muted",
              )}
            >
              {metric.detail}
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm font-semibold">
              Open {metric.report}
              <ArrowRight className="h-4 w-4" />
            </div>
          </button>
        ))}
      </div>

      <div className="grid gap-4 2xl:grid-cols-[1.34fr_0.86fr]">
        <WindowPanel
          actions={
            <Tabs onValueChange={(value) => setMetricView(value as keyof typeof metricKeyMap)} value={metricView}>
              <TabsList>
                <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
                <TabsTrigger value="revenue">Revenue</TabsTrigger>
                <TabsTrigger value="conversions">Conversions</TabsTrigger>
              </TabsList>
            </Tabs>
          }
          badge={<Badge variant="brand">Hoverable chart</Badge>}
          subtitle="Compare funnel pressure, revenue lift, and conversion quality with chart hover detail."
          title="Performance wave"
        >
          <PerformanceChart data={performanceData} dataKey={metricKeyMap[metricView]} />
        </WindowPanel>

        <WindowPanel
          actions={<Badge variant="ink">Activity feed</Badge>}
          badge={<Badge variant="neutral">Social style</Badge>}
          subtitle="A fast, X-card-like stream for team updates, client notes, and automation events."
          title="Signal feed"
        >
          <div className="space-y-3">
            {activityFeed.map((item) => (
              <button
                className="w-full rounded-[24px] border border-border bg-white/86 p-4 text-left transition hover:border-brand/16 hover:bg-white"
                key={item.id}
                onClick={() => openQuickAction("task")}
                type="button"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{item.author}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted">
                      {item.role} · {item.company}
                    </p>
                  </div>
                  <Badge variant="brand">{item.tag}</Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{item.content}</p>
                <div className="mt-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  <span>{item.timestamp}</span>
                  <span>
                    {item.likes} likes · {item.replies} replies
                  </span>
                </div>
              </button>
            ))}
          </div>
        </WindowPanel>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <WindowPanel
          actions={<Badge variant="accent">AI workspace</Badge>}
          badge={<Badge variant="neutral">Animated text</Badge>}
          subtitle="A standout module surface for AI briefs, review queues, and operator handoff."
          title="Agent deck"
          tone="ink"
        >
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/56">
                Active prompt state
              </p>
              <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.06em] text-white">
                <ScrambleText text="Queue briefs, summarize calls, and route next actions." />
              </p>
              <p className="mt-4 text-sm leading-7 text-white/68">
                The AI layer is treated like a first-class tool module, not a novelty panel.
                It gets its own framing, clear outputs, and an easy path back into CRM tasks.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={() => openQuickAction("report")} variant="accent">
                  Launch synth
                </Button>
                <Button onClick={() => openQuickAction("task")} variant="outline">
                  Send to workflow
                </Button>
              </div>
            </div>
            <div className="space-y-3">
              {[
                "New Morrow Labs legal summary draft ready for review.",
                "Blue Vale expansion brief converted into 6 launch tasks.",
                "Parcel Union risk digest updated after sentiment drift.",
              ].map((line) => (
                <div className="rounded-[22px] border border-white/10 bg-white/6 p-4" key={line}>
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/54">
                    <Sparkles className="h-3.5 w-3.5" />
                    Queue event
                  </div>
                  <p className="mt-3 text-sm leading-6 text-white/78">{line}</p>
                </div>
              ))}
            </div>
          </div>
        </WindowPanel>

        <WindowPanel
          actions={<Badge variant="lime">Click to inspect</Badge>}
          badge={<Badge variant="brand">Report drawer</Badge>}
          subtitle="Every KPI can open a deeper, branded report context."
          title={selectedMetric?.report ?? "Executive snapshots"}
        >
          <div className="space-y-4">
            <p className="text-sm leading-7 text-muted">
              {selectedMetric?.detail ??
                "Tap a metric above to open its detail report. Each summary card behaves like an entry point into a deeper analysis flow."}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Proposal lift", "+11 days faster"],
                ["Automation assist", "61% touch reduction"],
                ["Client sentiment", "84/100 stable"],
                ["Resource buffer", "18% under cap"],
              ].map(([label, value]) => (
                <button
                  className="rounded-[22px] border border-border bg-white/80 p-4 text-left transition hover:border-brand/16 hover:bg-white"
                  key={label}
                  onClick={() => openQuickAction("report")}
                  type="button"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    {label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.05em] text-ink">
                    {value}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </WindowPanel>
      </div>

      <Sheet open={Boolean(selectedMetric)} onOpenChange={(open) => !open && setSelectedMetric(null)}>
        <SheetContent>
          <SheetHeader>
            <Badge variant="brand">Metric report</Badge>
            <SheetTitle className="mt-3">
              {selectedMetric?.report ?? "Detail report"}
            </SheetTitle>
            <SheetDescription>{selectedMetric?.detail}</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <div className="rounded-[24px] border border-border bg-white/82 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Current value
              </p>
              <p className="mt-3 font-display text-4xl font-bold tracking-[-0.07em] text-ink">
                {selectedMetric?.value}
              </p>
              <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand-strong">
                <TrendingUp className="h-4 w-4" />
                {selectedMetric?.delta} vs last month
              </div>
            </div>
            <PerformanceChart data={performanceData} dataKey="revenue" />
            <Button className="w-full" onClick={() => openQuickAction("report")}>
              Turn this into a board report
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
