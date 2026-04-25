import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

export const AppShell = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-background">
    <div className="mx-auto min-h-screen max-w-md pb-28">{children}</div>
    <BottomNav />
  </div>
);
