"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bot,
  CreditCard,
  Gauge,
  Inbox,
  KanbanSquare,
  ListTodo,
  Settings2,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

import { BrandMark } from "@/components/brand/brand-mark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { navGroups } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

const iconMap = {
  Dashboard: Gauge,
  Contacts: UsersRound,
  Pipeline: KanbanSquare,
  Analytics: BarChart3,
  Tools: Bot,
  Tasks: ListTodo,
  Inbox,
  Billing: CreditCard,
  Settings: Settings2,
  Team: ShieldCheck,
};

const workspaceStats = [
  { label: "Automations", value: "124" },
  { label: "Pods", value: "8" },
  { label: "Uptime", value: "99%" },
];

export function WorkspaceSidebar({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { openBilling } = useWorkspace();

  return (
    <aside
      className={cn(
        "flex h-full w-full flex-col rounded-[30px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(238,233,225,0.86))] p-5 shadow-[0_26px_100px_-40px_rgba(15,23,42,0.32)] backdrop-blur-xl",
        className,
      )}
    >
      <div className="rounded-[26px] border border-white/70 bg-white/72 p-4">
        <BrandMark />
        <div className="mt-5 flex items-center justify-between rounded-[20px] border border-dashed border-brand/18 bg-brand/6 px-3 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Run mode
            </p>
            <p className="mt-1 font-display text-lg font-semibold tracking-[-0.05em] text-ink">
              Client ops stable
            </p>
          </div>
          <Badge variant="lime">Live</Badge>
        </div>
      </div>

      <div className="mt-6 flex-1 space-y-6 overflow-y-auto pr-1">
        {navGroups.map((group) => (
          <div key={group.title}>
            <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              {group.title}
            </p>
            <div className="space-y-1.5">
              {group.items.map((item) => {
                const Icon = iconMap[item.label as keyof typeof iconMap];
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    className={cn(
                      "group flex items-center gap-3 rounded-[18px] border px-3 py-3 transition",
                      active
                        ? "border-brand/18 bg-brand text-white shadow-[0_18px_50px_-26px_rgba(41,83,255,0.65)]"
                        : "border-transparent bg-white/40 text-muted hover:border-brand/10 hover:bg-white/84 hover:text-ink",
                    )}
                    href={item.href}
                    key={item.href}
                    onClick={onNavigate}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-[14px] border transition",
                        active
                          ? "border-white/20 bg-white/10 text-white"
                          : "border-border bg-white/80 text-muted group-hover:text-brand-strong",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1 font-medium">{item.label}</span>
                    {active ? (
                      <span className="rounded-full bg-white/12 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]">
                        Open
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-[26px] border border-black/10 bg-ink p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/56">
              Workspace status
            </p>
            <p className="mt-1 font-display text-lg font-semibold tracking-[-0.04em]">
              Orbit tier ready
            </p>
          </div>
          <Badge variant="accent">+12 seats</Badge>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {workspaceStats.map((stat) => (
            <div
              className="min-w-0 rounded-[16px] border border-white/10 bg-white/6 px-2 py-2.5 text-center"
              key={stat.label}
            >
              <p className="text-base font-bold leading-none text-white">{stat.value}</p>
              <p className="mt-1 break-all text-[9px] font-semibold uppercase leading-[1.35] tracking-[0.12em] text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <Button className="mt-4 w-full" onClick={openBilling} variant="accent">
          Upgrade workspace
        </Button>
      </div>
    </aside>
  );
}
