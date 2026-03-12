"use client";

import { Calendar, CheckCheck, Clock3, Plus, UserRound } from "lucide-react";
import { useMemo, useState } from "react";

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tasks } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

const statusColumns = ["Todo", "In Progress", "Review", "Done"] as const;

export function TasksScreen() {
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [tab, setTab] = useState("list");
  const { openQuickAction } = useWorkspace();

  const selectedTask = tasks.find((task) => task.id === selectedTaskId) ?? null;

  const grouped = useMemo(
    () =>
      statusColumns.map((status) => ({
        status,
        items: tasks.filter((task) => task.status === status),
      })),
    [],
  );

  return (
    <div className="space-y-4 pb-10">
      <SectionHeading
        action={
          <Button onClick={() => openQuickAction("task")}>
            <Plus className="h-4 w-4" />
            New task
          </Button>
        }
        detail="Tasks switch between structured list and board views, and every item can open an inspector-style detail drawer for more context."
        eyebrow="Workflow"
        title="Assignment and review flows with real state changes."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {[
          { label: "Open tasks", value: "12", icon: Clock3 },
          { label: "Due today", value: "4", icon: Calendar },
          { label: "Ready to close", value: "3", icon: CheckCheck },
        ].map(({ label, value, icon: Icon }) => (
          <button
            className="rounded-[26px] border border-border bg-white/84 p-5 text-left transition hover:-translate-y-1 hover:bg-white"
            key={label}
            onClick={() => openQuickAction("task")}
            type="button"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-brand/10 text-brand-strong">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              {label}
            </p>
            <p className="mt-1 font-display text-4xl font-semibold tracking-[-0.06em] text-ink">
              {value}
            </p>
          </button>
        ))}
      </div>

      <WindowPanel
        actions={
          <Tabs onValueChange={setTab} value={tab}>
            <TabsList>
              <TabsTrigger value="list">List</TabsTrigger>
              <TabsTrigger value="board">Board</TabsTrigger>
            </TabsList>
          </Tabs>
        }
        badge={<Badge variant="brand">View switch</Badge>}
        subtitle="Swap between list and board layouts with the same data model and live detail inspector."
        title="Task engine"
      >
        <Tabs onValueChange={setTab} value={tab}>
          <TabsContent className="space-y-3" value="list">
            {tasks.map((task) => (
              <button
                className={cn(
                  "grid w-full gap-3 rounded-[24px] border p-4 text-left transition md:grid-cols-[1.2fr_0.75fr_0.55fr]",
                  selectedTask?.id === task.id
                    ? "border-brand/18 bg-brand/8 shadow-[0_18px_60px_-40px_rgba(41,83,255,0.5)]"
                    : "border-border bg-white/84 hover:border-brand/16 hover:bg-white",
                )}
                key={task.id}
                onClick={() => setSelectedTaskId(task.id)}
                type="button"
              >
                <div>
                  <p className="font-semibold text-ink">{task.title}</p>
                  <p className="mt-1 text-sm text-muted">{task.account}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Owner
                    </p>
                    <p className="mt-1 font-medium text-ink">{task.owner}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Due
                    </p>
                    <p className="mt-1 font-medium text-ink">{task.due}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:justify-end">
                  <Badge
                    variant={
                      task.priority === "High"
                        ? "accent"
                        : task.priority === "Medium"
                          ? "brand"
                          : "neutral"
                    }
                  >
                    {task.priority}
                  </Badge>
                  <Badge variant="neutral">{task.status}</Badge>
                </div>
              </button>
            ))}
          </TabsContent>

          <TabsContent className="grid gap-4 xl:grid-cols-4" value="board">
            {grouped.map((column) => (
              <div className="rounded-[24px] border border-border bg-white/70 p-4" key={column.status}>
                <div className="mb-4 flex items-center justify-between">
                  <p className="font-display text-xl font-semibold tracking-[-0.05em] text-ink">
                    {column.status}
                  </p>
                  <Badge variant="neutral">{column.items.length}</Badge>
                </div>
                <div className="space-y-3">
                  {column.items.map((task) => (
                    <button
                      className="w-full rounded-[20px] border border-border bg-white/86 p-4 text-left transition hover:border-brand/16 hover:bg-white"
                      key={task.id}
                      onClick={() => setSelectedTaskId(task.id)}
                      type="button"
                    >
                      <p className="font-semibold text-ink">{task.title}</p>
                      <p className="mt-2 text-sm text-muted">{task.account}</p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </WindowPanel>

      <Sheet open={Boolean(selectedTask)} onOpenChange={(open) => !open && setSelectedTaskId(null)}>
        <SheetContent>
          <SheetHeader>
            <Badge variant="brand">{selectedTask?.status}</Badge>
            <SheetTitle className="mt-3">{selectedTask?.title}</SheetTitle>
            <SheetDescription>{selectedTask?.notes}</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[22px] border border-border bg-white/84 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Assignee
                </p>
                <p className="mt-2 flex items-center gap-2 font-semibold text-ink">
                  <UserRound className="h-4 w-4 text-muted" />
                  {selectedTask?.owner}
                </p>
              </div>
              <div className="rounded-[22px] border border-border bg-white/84 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Due
                </p>
                <p className="mt-2 font-semibold text-ink">{selectedTask?.due}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="accent">{selectedTask?.priority}</Badge>
              <Badge variant="neutral">{selectedTask?.account}</Badge>
            </div>
            <ParticleButton
              className="w-full"
              onClick={() => openQuickAction("task")}
              variant="accent"
            >
              Mark ready for review
            </ParticleButton>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
