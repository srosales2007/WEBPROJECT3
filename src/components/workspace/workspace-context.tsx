"use client";

import { createContext, useContext, useMemo, useState } from "react";

type QuickActionType = "lead" | "task" | "invite" | "report" | null;

type WorkspaceContextValue = {
  commandOpen: boolean;
  billingOpen: boolean;
  quickAction: QuickActionType;
  quickActionOpen: boolean;
  openCommand: () => void;
  setCommandOpen: (open: boolean) => void;
  openBilling: () => void;
  setBillingOpen: (open: boolean) => void;
  openQuickAction: (action: QuickActionType) => void;
  closeQuickAction: () => void;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [billingOpen, setBillingOpen] = useState(false);
  const [quickAction, setQuickAction] = useState<QuickActionType>(null);
  const [quickActionOpen, setQuickActionOpen] = useState(false);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      commandOpen,
      billingOpen,
      quickAction,
      quickActionOpen,
      openCommand: () => setCommandOpen(true),
      setCommandOpen,
      openBilling: () => setBillingOpen(true),
      setBillingOpen,
      openQuickAction: (action) => {
        setQuickAction(action);
        setQuickActionOpen(true);
      },
      closeQuickAction: () => {
        setQuickActionOpen(false);
        setQuickAction(null);
      },
    }),
    [billingOpen, commandOpen, quickAction, quickActionOpen],
  );

  return (
    <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error("useWorkspace must be used within WorkspaceProvider");
  }

  return context;
}
