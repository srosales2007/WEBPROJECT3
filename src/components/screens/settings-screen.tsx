"use client";

import { Paintbrush2, PlugZap, ShieldEllipsis, UserCog2 } from "lucide-react";
import { toast } from "sonner";

import { ParticleButton } from "@/components/feedback/particle-button";
import { SectionHeading } from "@/components/shared/section-heading";
import { WindowPanel } from "@/components/shared/window-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { integrations } from "@/data/demo-data";

export function SettingsScreen() {
  return (
    <div className="space-y-4 pb-10">
      <SectionHeading
        action={
          <ParticleButton
            onClick={() =>
              toast.success("Settings staged", {
                description: "Appearance, role defaults, and integration changes are ready to apply.",
              })
            }
          >
            Save settings
          </ParticleButton>
        }
        detail="Settings rows expand into real product controls: switches, integrations, appearance choices, and role behavior all live in one curated workspace."
        eyebrow="Settings"
        title="Preferences, roles, and integrations without dead ends."
      />

      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent className="mt-4 space-y-4" value="account">
          <div className="grid gap-4 xl:grid-cols-2">
            <WindowPanel
              actions={<Badge variant="brand">Roles</Badge>}
              badge={<Badge variant="neutral">Access</Badge>}
              subtitle="Controls for default access, approvals, and workspace routing."
              title="Role defaults"
            >
              <div className="space-y-4">
                {[
                  {
                    label: "Require approval for report exports",
                    checked: true,
                    icon: ShieldEllipsis,
                  },
                  {
                    label: "Auto-assign new leads to revenue design",
                    checked: false,
                    icon: UserCog2,
                  },
                  {
                    label: "Create tasks from inbox replies by default",
                    checked: true,
                    icon: PlugZap,
                  },
                ].map(({ label, checked, icon: Icon }) => (
                  <div className="flex items-center justify-between gap-4 rounded-[22px] border border-border bg-white/84 p-4" key={label}>
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[16px] bg-brand/10 text-brand-strong">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <div>
                        <p className="font-semibold text-ink">{label}</p>
                        <p className="mt-1 text-sm text-muted">Operational default for new workspaces.</p>
                      </div>
                    </div>
                    <Switch defaultChecked={Boolean(checked)} />
                  </div>
                ))}
              </div>
            </WindowPanel>

            <WindowPanel
              actions={<Badge variant="accent">Theme</Badge>}
              badge={<Badge variant="neutral">Appearance</Badge>}
              subtitle="Theme options preserve the brand while still feeling configurable."
              title="Visual system"
            >
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Cobalt core", "Brand default"],
                  ["Slate lab", "Muted review mode"],
                  ["Signal pop", "High contrast accents"],
                ].map(([label, detail], index) => (
                  <button
                    className={`rounded-[22px] border p-4 text-left transition ${
                      index === 0
                        ? "border-brand/18 bg-brand/8 shadow-[0_18px_60px_-40px_rgba(41,83,255,0.45)]"
                        : "border-border bg-white/84 hover:border-brand/16 hover:bg-white"
                    }`}
                    key={label}
                    type="button"
                  >
                    <Paintbrush2 className="h-[18px] w-[18px] text-brand-strong" />
                    <p className="mt-3 font-semibold text-ink">{label}</p>
                    <p className="mt-1 text-sm text-muted">{detail}</p>
                  </button>
                ))}
              </div>
            </WindowPanel>
          </div>
        </TabsContent>

        <TabsContent className="mt-4" value="appearance">
          <WindowPanel
            actions={<Badge variant="lime">Customizable</Badge>}
            badge={<Badge variant="neutral">Brand system</Badge>}
            subtitle="A tight appearance system with a few opinionated options, not a generic theme dump."
            title="Workspace styling"
          >
            <div className="grid gap-4 lg:grid-cols-3">
              {[
                "Use retro window headers in dense modules",
                "Show grid texture in empty states",
                "Keep accent orange reserved for action moments",
              ].map((item) => (
                <div className="rounded-[22px] border border-border bg-white/84 p-5" key={item}>
                  <p className="text-sm leading-7 text-muted">{item}</p>
                </div>
              ))}
            </div>
          </WindowPanel>
        </TabsContent>

        <TabsContent className="mt-4" value="integrations">
          <WindowPanel
            actions={<Badge variant="brand">Live connections</Badge>}
            badge={<Badge variant="neutral">Integrations</Badge>}
            subtitle="Connected systems stay visible and actionable, with clear review states."
            title="Connected stack"
          >
            <div className="space-y-3">
              {integrations.map((integration) => (
                <div className="flex flex-col gap-3 rounded-[22px] border border-border bg-white/84 p-4 md:flex-row md:items-center md:justify-between" key={integration.id}>
                  <div>
                    <p className="font-semibold text-ink">{integration.name}</p>
                    <p className="mt-1 text-sm text-muted">{integration.detail}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={
                        integration.status === "Connected"
                          ? "brand"
                          : integration.status === "Needs Review"
                            ? "accent"
                            : "neutral"
                      }
                    >
                      {integration.status}
                    </Badge>
                    <Button variant="secondary">Open</Button>
                  </div>
                </div>
              ))}
            </div>
          </WindowPanel>
        </TabsContent>
      </Tabs>
    </div>
  );
}
