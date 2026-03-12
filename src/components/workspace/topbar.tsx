"use client";

import { Bell, Command, Menu, Plus, Search, Settings2, Sparkles } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { notifications } from "@/data/demo-data";
import { useWorkspace } from "@/components/workspace/workspace-context";

export function WorkspaceTopbar({
  title,
  subtitle,
  onOpenMenu,
}: {
  title: string;
  subtitle: string;
  onOpenMenu: () => void;
}) {
  const { openBilling, openCommand, openQuickAction } = useWorkspace();

  return (
    <div className="sticky top-0 z-30 mb-6 rounded-[28px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(245,240,232,0.72))] px-4 py-4 shadow-[0_18px_80px_-44px_rgba(15,23,42,0.35)] backdrop-blur-xl lg:px-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-start gap-3">
          <button
            className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-border bg-white/74 text-muted lg:hidden"
            onClick={onOpenMenu}
            type="button"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">Workspace</Badge>
              <Badge variant="brand">Always on</Badge>
            </div>
            <h1 className="mt-3 font-display text-[clamp(1.7rem,2.4vw,2.7rem)] font-bold tracking-[-0.08em] text-ink">
              {title}
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-muted">{subtitle}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <button
            className="flex h-12 min-w-[280px] items-center justify-between rounded-[18px] border border-border bg-white/78 px-4 text-left text-sm text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition hover:border-brand/20 hover:bg-white"
            onClick={openCommand}
            type="button"
          >
            <span className="flex items-center gap-3">
              <Search className="h-4 w-4" />
              Search commands, agents, and reports
            </span>
            <span className="hidden items-center gap-2 rounded-full border border-border bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] md:flex">
              <Command className="h-3.5 w-3.5" />
              Ctrl K
            </span>
          </button>

          <div className="flex items-center gap-2">
            <Button onClick={() => openQuickAction("lead")} variant="secondary">
              <Plus className="h-4 w-4" />
              New lead
            </Button>
            <Button className="hidden sm:inline-flex" onClick={openBilling} variant="accent">
              <Sparkles className="h-4 w-4" />
              Upgrade
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative inline-flex h-12 w-12 items-center justify-center rounded-[18px] border border-border bg-white/78 text-muted transition hover:text-ink">
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-accent" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[360px]">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.map((item) => (
                  <DropdownMenuItem className="items-start py-3" key={item.id}>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-ink">{item.title}</span>
                        <Badge
                          variant={
                            item.level === "Critical"
                              ? "accent"
                              : item.level === "Watch"
                                ? "lime"
                                : "brand"
                          }
                        >
                          {item.level}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm leading-5 text-muted">{item.detail}</p>
                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                        {item.time}
                      </p>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="inline-flex items-center gap-3 rounded-[18px] border border-border bg-white/78 px-3 py-2.5 transition hover:border-brand/20 hover:bg-white">
                  <Avatar className="h-9 w-9 rounded-full border border-white/60">
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                  <div className="hidden text-left sm:block">
                    <p className="text-sm font-semibold text-ink">Santi Cruz</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted">
                      Admin
                    </p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Profile</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => openQuickAction("invite")}>
                  Invite teammate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={openBilling}>Billing and plans</DropdownMenuItem>
                <DropdownMenuItem onClick={openCommand}>Open command search</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => openQuickAction("task")}>
                  <Settings2 className="mr-2 h-4 w-4" />
                  Workspace preferences
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
}
