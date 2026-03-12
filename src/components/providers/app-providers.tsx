"use client";

import { Toaster } from "sonner";

import { TooltipProvider } from "@/components/ui/tooltip";
import { WorkspaceProvider } from "@/components/workspace/workspace-context";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider delayDuration={120}>
      <WorkspaceProvider>
        {children}
        <Toaster
          richColors
          closeButton
          position="top-right"
          toastOptions={{
            className:
              "!border !border-white/70 !rounded-[22px] !bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(245,240,232,0.96))] !text-[#0f172a] !shadow-[0_22px_80px_-30px_rgba(15,23,42,0.35)]",
          }}
        />
      </WorkspaceProvider>
    </TooltipProvider>
  );
}
