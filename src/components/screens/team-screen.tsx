"use client";

import { Plus, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { useState } from "react";

import { SectionHeading } from "@/components/shared/section-heading";
import { WindowPanel } from "@/components/shared/window-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { teamMembers } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

export function TeamScreen() {
  const [selectedMemberId, setSelectedMemberId] = useState(teamMembers[0].id);
  const { openQuickAction } = useWorkspace();

  const selectedMember =
    teamMembers.find((member) => member.id === selectedMemberId) ?? teamMembers[0];

  return (
    <div className="space-y-4 pb-10">
      <SectionHeading
        action={
          <Button onClick={() => openQuickAction("invite")}>
            <Plus className="h-4 w-4" />
            Invite teammate
          </Button>
        }
        detail="The team area mixes people cards, utilization, and role context so it feels like a real workspace admin surface rather than a flat directory."
        eyebrow="Team"
        title="Member profiles, roles, and capacity signals."
      />

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <WindowPanel
          actions={<Badge variant="brand">{teamMembers.length} members</Badge>}
          badge={<Badge variant="neutral">Directory</Badge>}
          subtitle="Each member card is clickable and updates the adjacent profile panel."
          title="Workspace roster"
        >
          <div className="grid gap-3 md:grid-cols-2">
            {teamMembers.map((member) => (
              <button
                className={cn(
                  "rounded-[24px] border p-4 text-left transition hover:-translate-y-1 hover:bg-white",
                  selectedMember.id === member.id
                    ? "border-brand/18 bg-brand/8 shadow-[0_18px_60px_-40px_rgba(41,83,255,0.45)]"
                    : "border-border bg-white/84",
                )}
                key={member.id}
                onClick={() => setSelectedMemberId(member.id)}
                type="button"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-sm font-bold uppercase tracking-[0.18em] text-white">
                    {member.initials}
                  </div>
                  <Badge
                    variant={
                      member.status === "Online"
                        ? "brand"
                        : member.status === "In Review"
                          ? "accent"
                          : "neutral"
                    }
                  >
                    {member.status}
                  </Badge>
                </div>
                <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.05em] text-ink">
                  {member.name}
                </p>
                <p className="mt-1 text-sm text-muted">{member.role}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{member.focus}</p>
              </button>
            ))}
          </div>
        </WindowPanel>

        <WindowPanel
          actions={<Badge variant="accent">Selected</Badge>}
          badge={<Badge variant="brand">Profile</Badge>}
          subtitle="A detail panel for utilization, role emphasis, and collaborative actions."
          title={selectedMember.name}
        >
          <div className="rounded-[24px] border border-border bg-white/84 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display text-3xl font-semibold tracking-[-0.06em] text-ink">
                  {selectedMember.role}
                </p>
                <p className="mt-2 text-sm text-muted">{selectedMember.location}</p>
              </div>
              <Button onClick={() => openQuickAction("invite")} variant="secondary">
                Reassign role
              </Button>
            </div>
            <p className="mt-4 text-sm leading-7 text-muted">{selectedMember.focus}</p>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              {
                label: "Utilization",
                value: `${selectedMember.utilization}%`,
                icon: UsersRound,
              },
              { label: "Status", value: selectedMember.status, icon: ShieldCheck },
              { label: "Workspace fit", value: "Strong", icon: Sparkles },
            ].map(({ label, value, icon: Icon }, index) => (
              <div className="rounded-[22px] border border-border bg-white/84 p-4" key={label}>
                <Icon className="h-[18px] w-[18px] text-brand-strong" />
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {label}
                </p>
                <p className="mt-1 font-display text-3xl font-semibold tracking-[-0.06em] text-ink">
                  {value}
                </p>
                {index === 0 ? (
                  <Progress className="mt-4" value={selectedMember.utilization} />
                ) : null}
              </div>
            ))}
          </div>
        </WindowPanel>
      </div>
    </div>
  );
}
