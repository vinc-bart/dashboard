"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ToastProvider, useToast } from "design-system";

export type NotificationTone = "status" | "danger";

export type NotifyInput = {
  tone: NotificationTone;
  message: string;
};

type NotificationContextValue = {
  notify: (input: NotifyInput) => void;
};

const NotificationContext = createContext<NotificationContextValue | null>(null);

export function useNotify() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error("useNotify must be used within NotificationProvider");
  }
  return ctx.notify;
}

function NotifyBridge({ children }: Readonly<{ children: ReactNode }>) {
  const toast = useToast();
  const notify = useCallback(
    (input: NotifyInput) => {
      toast({
        tone: input.tone === "danger" ? "danger" : "success",
        message: input.message,
      });
    },
    [toast],
  );
  const value = useMemo(() => ({ notify }), [notify]);
  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function NotificationProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const t = useTranslations("Common");
  return (
    <ToastProvider closeLabel={t("dismissNotification")} duration={5_000} limit={3} position="bottom-right">
      <NotifyBridge>{children}</NotifyBridge>
    </ToastProvider>
  );
}
