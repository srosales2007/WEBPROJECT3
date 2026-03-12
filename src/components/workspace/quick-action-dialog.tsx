"use client";

import { Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useWorkspace } from "@/components/workspace/workspace-context";

const quickActionCopy = {
  lead: {
    title: "Create lead",
    description: "Spin up a routed lead card with owner, source, and launch notes.",
    cta: "Create lead",
  },
  task: {
    title: "Create task",
    description: "Add a workflow item with priority, due date, and pod ownership.",
    cta: "Save task",
  },
  invite: {
    title: "Invite teammate",
    description: "Add a collaborator and stage their workspace permissions.",
    cta: "Send invite",
  },
  report: {
    title: "Launch report",
    description: "Queue a branded performance report for leadership review.",
    cta: "Launch report",
  },
} as const;

export function QuickActionDialog() {
  const { quickAction, quickActionOpen, closeQuickAction } = useWorkspace();
  const content = quickAction ? quickActionCopy[quickAction] : null;

  return (
    <Dialog open={quickActionOpen} onOpenChange={(open) => !open && closeQuickAction()}>
      <DialogContent className="w-[min(92vw,620px)]">
        <DialogHeader>
          <div className="mb-3 flex items-center gap-2">
            <Badge variant="brand">Quick action</Badge>
            <Badge variant="neutral">Fast create</Badge>
          </div>
          <DialogTitle>{content?.title ?? "Create item"}</DialogTitle>
          <DialogDescription>{content?.description}</DialogDescription>
        </DialogHeader>
        <div className="mt-6 grid gap-4">
          <Input placeholder="Name or title" />
          <div className="grid gap-4 md:grid-cols-2">
            <Input placeholder="Owner or assignee" />
            <Input placeholder="Account, workspace, or channel" />
          </div>
          <Input placeholder="Notes, next steps, or rollout context" />
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button onClick={closeQuickAction} variant="ghost">
            Cancel
          </Button>
          <Button
            onClick={() => {
              toast.success(content?.title ?? "Action staged", {
                description: "The workspace queued the draft and opened it for review.",
              });
              closeQuickAction();
            }}
          >
            <Sparkles className="h-4 w-4" />
            {content?.cta ?? "Continue"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
