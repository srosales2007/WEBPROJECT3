"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";

import { BillingModal } from "@/components/workspace/billing-modal";
import { CommandPalette } from "@/components/workspace/command-palette";
import { FloatingActions } from "@/components/workspace/floating-actions";
import { QuickActionDialog } from "@/components/workspace/quick-action-dialog";
import { WorkspaceSidebar } from "@/components/workspace/sidebar";
import { WorkspaceTopbar } from "@/components/workspace/topbar";
import { Sheet, SheetContent } from "@/components/ui/sheet";

const routeMeta: Record<string, { title: string; subtitle: string }> = {
  "/": {
    title: "Client command deck",
    subtitle:
      "Monitor revenue, client health, and automations from a branded control room that feels equal parts CRM, studio system, and analytics cockpit.",
  },
  "/contacts": {
    title: "CRM and contact pulse",
    subtitle:
      "Track account signals, deal context, notes, and operator history from a split list-detail workspace.",
  },
  "/pipeline": {
    title: "Pipeline motion board",
    subtitle:
      "Move deals across structured stages, focus on value at risk, and inspect close blockers without leaving the board.",
  },
  "/analytics": {
    title: "Revenue and signal analytics",
    subtitle:
      "Compare channel mix, attribution health, and campaign lift with a branded analytics surface built for leadership review.",
  },
  "/tools": {
    title: "Automation and AI modules",
    subtitle:
      "Browse production tools, open module views, and preview the next wave of workflow systems inside one product shell.",
  },
  "/tasks": {
    title: "Workflow and delivery queue",
    subtitle:
      "Keep pod assignments, due dates, and reviews moving through a compact task engine with board and list states.",
  },
  "/inbox": {
    title: "Inbox and activity hub",
    subtitle:
      "Read client messages, automation alerts, and internal updates in one layered communication center.",
  },
  "/billing": {
    title: "Plans, invoices, and usage",
    subtitle:
      "See current plan posture, seat pressure, and upgrade paths from a premium billing workspace.",
  },
  "/settings": {
    title: "Workspace preferences",
    subtitle:
      "Tune roles, integrations, appearance, and automation defaults without breaking the system rhythm.",
  },
  "/team": {
    title: "Team directory and roles",
    subtitle:
      "View utilization, assign specialties, and keep every collaborator connected to the same operating system.",
  },
};

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const meta = useMemo(() => {
    return routeMeta[pathname] ?? routeMeta["/"];
  }, [pathname]);

  return (
    <>
      <div className="relative min-h-screen overflow-hidden px-3 py-3 text-ink lg:px-4 lg:py-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(41,83,255,0.14),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,126,58,0.12),transparent_26%)]" />
        <div className="relative grid min-h-[calc(100vh-1.5rem)] gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="hidden lg:block">
            <WorkspaceSidebar className="sticky top-4 h-[calc(100vh-2rem)]" />
          </div>

          <div className="min-w-0">
            <WorkspaceTopbar
              onOpenMenu={() => setMobileOpen(true)}
              subtitle={meta.subtitle}
              title={meta.title}
            />

            <AnimatePresence mode="wait">
              <motion.main
                animate={{ opacity: 1, y: 0 }}
                className="min-h-[calc(100vh-10rem)]"
                exit={{ opacity: 0, y: 12 }}
                initial={{ opacity: 0, y: 12 }}
                key={pathname}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                {children}
              </motion.main>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent className="p-3" side="left">
          <WorkspaceSidebar className="h-full" onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <CommandPalette />
      <BillingModal />
      <QuickActionDialog />
      <FloatingActions />
    </>
  );
}
