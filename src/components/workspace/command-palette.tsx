"use client";

import {
  startTransition,
  useDeferredValue,
  useEffect,
  useEffectEvent,
  useMemo,
  useState,
} from "react";
import { Command, CornerDownLeft, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { commandItems } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

const commandAccent = {
  Commands: "brand",
  Screens: "neutral",
  Tools: "lime",
  Reports: "accent",
} as const;

export function CommandPalette() {
  const router = useRouter();
  const { commandOpen, setCommandOpen, openBilling, openQuickAction } =
    useWorkspace();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const normalized = deferredQuery.toLowerCase().trim();
    if (!normalized) {
      return commandItems;
    }

    return commandItems.filter((item) =>
      `${item.title} ${item.hint} ${item.group}`.toLowerCase().includes(normalized),
    );
  }, [deferredQuery]);

  const onShortcut = useEffectEvent((event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      setCommandOpen(true);
    }

    if (event.key === "Escape") {
      setCommandOpen(false);
    }
  });

  useEffect(() => {
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  return (
    <Dialog
      onOpenChange={(open) => {
        setCommandOpen(open);
        if (!open) {
          setQuery("");
        }
      }}
      open={commandOpen}
    >
      <DialogContent className="overflow-hidden p-0">
        <div className="border-b border-border px-6 pb-4 pt-6">
          <DialogHeader className="mb-5">
            <DialogTitle className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-[16px] border border-brand/15 bg-brand/10 text-brand-strong">
                <Command className="h-[18px] w-[18px]" />
              </span>
              Action Search
            </DialogTitle>
            <DialogDescription>
              Jump between screens, launch reports, and fire off workspace actions
              without leaving your current view.
            </DialogDescription>
          </DialogHeader>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              autoFocus
              className="h-14 rounded-[20px] border-white/70 bg-white/86 pl-11 text-base"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search commands, reports, screens, or agents..."
              value={query}
            />
          </div>
        </div>
        <div className="max-h-[60vh] overflow-y-auto px-3 pb-3">
          {filtered.map((item) => (
            <button
              className={cn(
                "group flex w-full items-center gap-4 rounded-[20px] border border-transparent px-3 py-3 text-left transition hover:border-brand/15 hover:bg-brand/7",
              )}
              key={item.id}
              onClick={() => {
                if (item.href) {
                  startTransition(() => router.push(item.href!));
                }

                if (item.action === "billing") {
                  openBilling();
                }

                if (item.action === "new-lead") {
                  openQuickAction("lead");
                }

                if (item.action === "new-task") {
                  openQuickAction("task");
                }

                if (item.action === "invite") {
                  openQuickAction("invite");
                }

                if (item.action === "report") {
                  openQuickAction("report");
                }

                setCommandOpen(false);
              }}
              type="button"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] border border-border bg-white/90 text-muted transition group-hover:border-brand/20 group-hover:text-brand-strong">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-ink">{item.title}</span>
                  <Badge variant={commandAccent[item.group]}>{item.group}</Badge>
                </div>
                <p className="mt-1 truncate text-sm text-muted">{item.hint}</p>
              </div>
              <div className="hidden items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted md:flex">
                Run
                <CornerDownLeft className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
          {!filtered.length ? (
            <div className="mx-3 mb-3 rounded-[24px] border border-dashed border-border bg-white/60 p-8 text-center">
              <p className="font-display text-lg font-semibold tracking-[-0.04em] text-ink">
                No direct matches
              </p>
              <p className="mt-2 text-sm text-muted">
                Try a client name, module, or a command like &quot;upgrade&quot; or
                &quot;new lead&quot;.
              </p>
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
