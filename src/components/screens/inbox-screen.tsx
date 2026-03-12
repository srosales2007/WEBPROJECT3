"use client";

import { ArrowUpRight, MessageSquareReply, SendHorizontal } from "lucide-react";
import { useState } from "react";

import { SectionHeading } from "@/components/shared/section-heading";
import { WindowPanel } from "@/components/shared/window-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { threads } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

export function InboxScreen() {
  const [selectedThreadId, setSelectedThreadId] = useState(threads[0].id);
  const [mode, setMode] = useState<"All" | "Unread">("All");
  const { openQuickAction } = useWorkspace();

  const visibleThreads = threads.filter((thread) =>
    mode === "Unread" ? thread.unread : true,
  );

  const activeThread =
    visibleThreads.find((thread) => thread.id === selectedThreadId) ?? visibleThreads[0];

  return (
    <div className="space-y-4 pb-10">
      <SectionHeading
        action={
          <Button onClick={() => openQuickAction("task")} variant="secondary">
            <MessageSquareReply className="h-4 w-4" />
            Queue reply
          </Button>
        }
        detail="The inbox combines client mail, system alerts, and internal updates into one layered message center with list, preview, and follow-up actions."
        eyebrow="Inbox"
        title="Communication hub with preview and response flows."
      />

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.05fr_0.75fr]">
        <WindowPanel
          actions={<Badge variant="brand">{visibleThreads.length} threads</Badge>}
          badge={<Badge variant="neutral">List</Badge>}
          subtitle="Switch between all traffic and unread signals from the same communication rail."
          title="Messages"
        >
          <div className="mb-4 flex gap-2">
            {(["All", "Unread"] as const).map((option) => (
              <button
                className={cn(
                  "rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition",
                  mode === option
                    ? "border-brand/18 bg-brand text-white"
                    : "border-border bg-white/80 text-muted hover:border-brand/16 hover:text-ink",
                )}
                key={option}
                onClick={() => setMode(option)}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {visibleThreads.map((thread) => (
              <button
                className={cn(
                  "w-full rounded-[22px] border p-4 text-left transition",
                  activeThread?.id === thread.id
                    ? "border-brand/18 bg-brand/8 shadow-[0_18px_60px_-40px_rgba(41,83,255,0.5)]"
                    : "border-border bg-white/84 hover:border-brand/16 hover:bg-white",
                )}
                key={thread.id}
                onClick={() => setSelectedThreadId(thread.id)}
                type="button"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{thread.sender}</p>
                    <p className="text-sm text-muted">{thread.company}</p>
                  </div>
                  {thread.unread ? <Badge variant="accent">Unread</Badge> : null}
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{thread.preview}</p>
                <div className="mt-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  <span>{thread.channel}</span>
                  <span>{thread.time}</span>
                </div>
              </button>
            ))}
          </div>
        </WindowPanel>

        {activeThread ? (
          <WindowPanel
            actions={<Badge variant="accent">{activeThread.channel}</Badge>}
            badge={<Badge variant="brand">Preview</Badge>}
            subtitle="Clicking any thread updates the center preview in place so the hub always feels alive."
            title={activeThread.sender}
          >
            <div className="rounded-[26px] border border-border bg-white/84 p-5">
              <div className="flex flex-wrap gap-2">
                {activeThread.tags.map((tag) => (
                  <Badge key={tag} variant="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-muted">{activeThread.detail}</p>
            </div>
            <div className="mt-4 rounded-[24px] border border-border bg-brand/6 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Suggested response
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                Acknowledge the blocker, summarize the next step, and route the action into the
                workflow queue so the team can close the loop inside the product.
              </p>
            </div>
          </WindowPanel>
        ) : null}

        <WindowPanel
          actions={<Badge variant="lime">Follow-up</Badge>}
          badge={<Badge variant="neutral">Actions</Badge>}
          subtitle="Quick follow-up tools keep the inbox connected to tasks, CRM, and reporting."
          title="Response tools"
        >
          <div className="space-y-3">
            {[
              "Create a task from this thread",
              "Open account context in CRM",
              "Launch a diagnostic report",
            ].map((action) => (
              <button
                className="w-full rounded-[22px] border border-border bg-white/84 p-4 text-left transition hover:border-brand/16 hover:bg-white"
                key={action}
                onClick={() => openQuickAction("task")}
                type="button"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-ink">{action}</p>
                  <ArrowUpRight className="h-4 w-4 text-muted" />
                </div>
              </button>
            ))}
          </div>
          <div className="mt-5 space-y-3">
            <Input placeholder="Draft a fast reply..." />
            <Button className="w-full" onClick={() => openQuickAction("task")}>
              <SendHorizontal className="h-4 w-4" />
              Queue response draft
            </Button>
          </div>
        </WindowPanel>
      </div>
    </div>
  );
}
