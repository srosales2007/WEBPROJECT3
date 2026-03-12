"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, BriefcaseBusiness, Plus, Sparkles, UserPlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/components/workspace/workspace-context";

const actions = [
  { id: "lead", label: "New lead", icon: BriefcaseBusiness },
  { id: "task", label: "New task", icon: Sparkles },
  { id: "report", label: "Launch report", icon: Bot },
  { id: "invite", label: "Invite teammate", icon: UserPlus },
] as const;

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const { openQuickAction } = useWorkspace();

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-40 hidden md:block">
      <div className="relative flex flex-col items-end gap-3">
        <AnimatePresence>
          {open ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="pointer-events-auto flex flex-col items-end gap-3"
              exit={{ opacity: 0, y: 16 }}
              initial={{ opacity: 0, y: 16 }}
            >
              {actions.map((action, index) => {
                const Icon = action.icon;

                return (
                  <motion.button
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="flex items-center gap-3 rounded-full border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(245,240,232,0.94))] px-4 py-3 text-sm font-semibold text-ink shadow-[0_20px_60px_-28px_rgba(15,23,42,0.35)]"
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    key={action.id}
                    onClick={() => {
                      openQuickAction(action.id);
                      setOpen(false);
                    }}
                    transition={{ delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    type="button"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
                      <Icon className="h-4 w-4" />
                    </span>
                    {action.label}
                  </motion.button>
                );
              })}
            </motion.div>
          ) : null}
        </AnimatePresence>
        <Button
          className={cn(
            "pointer-events-auto h-16 w-16 rounded-[22px] shadow-[0_24px_80px_-28px_rgba(41,83,255,0.55)]",
            open && "bg-ink",
          )}
          onClick={() => setOpen((value) => !value)}
          size="icon"
        >
          <Plus className={cn("h-6 w-6 transition", open && "rotate-45")} />
        </Button>
      </div>
    </div>
  );
}
