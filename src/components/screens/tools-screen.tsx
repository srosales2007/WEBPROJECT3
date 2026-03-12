"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Bot, Search, WandSparkles } from "lucide-react";
import { useDeferredValue, useMemo, useRef, useState } from "react";

import { ScrambleText } from "@/components/brand/scramble-text";
import { ParticleButton } from "@/components/feedback/particle-button";
import { SectionHeading } from "@/components/shared/section-heading";
import { WindowPanel } from "@/components/shared/window-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { tools } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

export function ToolsScreen() {
  const [query, setQuery] = useState("");
  const [selectedToolId, setSelectedToolId] = useState(tools[0].id);
  const { openQuickAction } = useWorkspace();
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const deferredQuery = useDeferredValue(query);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) =>
      `${tool.name} ${tool.category} ${tool.summary} ${tool.outputs.join(" ")}`
        .toLowerCase()
        .includes(deferredQuery.toLowerCase()),
    );
  }, [deferredQuery]);

  const selectedTool =
    filteredTools.find((tool) => tool.id === selectedToolId) ?? filteredTools[0] ?? tools[0];

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [36, -30]);
  const rotate = useTransform(scrollYProgress, [0, 1], [2, -2]);

  return (
    <div className="space-y-4 pb-16">
      <SectionHeading
        action={
          <ParticleButton onClick={() => openQuickAction("report")}>
            Launch module
          </ParticleButton>
        }
        detail="Each tool card behaves like its own module entry point. The page keeps the product feeling deep by combining a searchable catalog, a live preview surface, and a scroll-reactive showcase."
        eyebrow="Modules"
        title="Automation, AI, and campaign tools inside one branded workspace."
      />

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <WindowPanel
          actions={<Badge variant="brand">{filteredTools.length} tools</Badge>}
          badge={<Badge variant="neutral">Searchable grid</Badge>}
          subtitle="Filter by name, category, or output and click any card to change the active module preview."
          title="Tool catalog"
        >
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              className="pl-11"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search modules, AI flows, or campaign tools"
              value={query}
            />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {filteredTools.map((tool) => (
              <button
                className={cn(
                  "rounded-[24px] border p-4 text-left transition hover:-translate-y-1 hover:bg-white",
                  selectedTool.id === tool.id
                    ? "border-brand/18 bg-brand/8 shadow-[0_18px_60px_-40px_rgba(41,83,255,0.45)]"
                    : "border-border bg-white/84",
                )}
                key={tool.id}
                onClick={() => setSelectedToolId(tool.id)}
                type="button"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[16px] bg-brand/10 text-brand-strong">
                    <WandSparkles className="h-[18px] w-[18px]" />
                  </div>
                  <Badge
                    variant={
                      tool.status === "Live"
                        ? "brand"
                        : tool.status === "Preview"
                          ? "neutral"
                          : "accent"
                    }
                  >
                    {tool.status}
                  </Badge>
                </div>
                <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.05em] text-ink">
                  {tool.name}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {tool.category}
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">{tool.summary}</p>
                <p className="mt-4 text-sm font-semibold text-brand-strong">{tool.impact}</p>
              </button>
            ))}
          </div>
        </WindowPanel>

        <WindowPanel
          actions={<Badge variant="accent">{selectedTool.status}</Badge>}
          badge={<Badge variant="brand">Active module</Badge>}
          subtitle="A dedicated module screen with outputs, status, and fast actions so tools feel like true product areas."
          title={selectedTool.name}
          tone="brand"
        >
          <div className="grid gap-4">
            <div className="rounded-[26px] border border-white/70 bg-white/74 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                Current mode
              </p>
              <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.06em] text-ink">
                <ScrambleText text={selectedTool.summary} />
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {selectedTool.outputs.map((output) => (
                <button
                  className="rounded-[22px] border border-white/70 bg-white/80 p-4 text-left transition hover:-translate-y-1"
                  key={output}
                  onClick={() => openQuickAction("report")}
                  type="button"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Output
                  </p>
                  <p className="mt-2 font-semibold text-ink">{output}</p>
                </button>
              ))}
            </div>
            <div className="rounded-[24px] border border-white/70 bg-[linear-gradient(180deg,rgba(17,19,26,0.96),rgba(39,46,60,0.92))] p-5 text-white">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/54">
                    System note
                  </p>
                  <p className="mt-2 text-lg font-semibold">Signal: {selectedTool.signal}</p>
                </div>
                <Bot className="h-6 w-6 text-acid" />
              </div>
              <p className="mt-3 text-sm leading-7 text-white/72">
                This module uses the same system framing as the rest of the app, but the
                content becomes more experimental here: animated text, bold output cards, and
                a stronger software-window aesthetic.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button onClick={() => openQuickAction("report")} variant="accent">
                  Run demo output
                </Button>
                <Button onClick={() => openQuickAction("task")} variant="outline">
                  Queue follow-up
                </Button>
              </div>
            </div>
          </div>
        </WindowPanel>
      </div>

      <WindowPanel
        actions={<Badge variant="neutral">Scroll reactive</Badge>}
        badge={<Badge variant="lime">Showcase</Badge>}
        className="overflow-visible"
        subtitle="A selective scroll-driven module section adds motion and poster energy without turning the whole app into a gimmick."
        title="AI workspace preview"
      >
        <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]" ref={showcaseRef}>
          <div className="space-y-4">
            {[
              "Ingest transcripts and scope notes.",
              "Generate structured briefs and rollout tasks.",
              "Send action bundles back into CRM, tasks, and reporting.",
            ].map((step, index) => (
              <div className="rounded-[22px] border border-border bg-white/84 p-5" key={step}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Step 0{index + 1}
                </p>
                <p className="mt-2 text-sm leading-7 text-muted">{step}</p>
              </div>
            ))}
          </div>

          <motion.div style={{ rotate, y }}>
            <div className="rounded-[30px] border border-black/10 bg-[linear-gradient(180deg,rgba(17,19,26,0.96),rgba(39,46,60,0.92))] p-5 text-white shadow-[0_30px_100px_-36px_rgba(15,23,42,0.55)]">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  <span className="h-2.5 w-2.5 rounded-full bg-acid" />
                </div>
                <Badge variant="accent">Preview loop</Badge>
              </div>
              <p className="mt-5 font-display text-3xl font-semibold tracking-[-0.06em]">
                <ScrambleText text="Brief Synth running through onboarding transcripts." />
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {[
                  "Transcript cluster loaded",
                  "Goals extracted from meeting notes",
                  "Draft brief assembled with stakeholders",
                  "Task bundle ready for approval",
                ].map((item) => (
                  <div className="rounded-[20px] border border-white/10 bg-white/6 p-4" key={item}>
                    <p className="text-sm leading-6 text-white/76">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </WindowPanel>
    </div>
  );
}
