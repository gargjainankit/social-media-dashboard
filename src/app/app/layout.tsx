"use client";

import { usePathname } from "next/navigation";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppTopbar } from "@/components/layout/app-topbar";
import { RequireAuth } from "@/components/require-auth";

const titles: Record<string, string> = {
  "/app": "Dashboard",
  "/app/inbox": "Unified Inbox",
  "/app/contacts": "Contacts",
  "/app/leads": "Leads",
  "/app/campaigns": "Campaigns",
  "/app/reviews": "Reviews",
  "/app/integrations": "Integrations",
  "/app/automations": "Automations",
  "/app/ai": "AI Tools",
  "/app/analytics": "Analytics",
  "/app/team": "Team",
  "/app/settings": "Settings",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const title = titles[pathname] ?? "CentralHub AI";

  return (
    <RequireAuth>
      <div className="flex min-h-screen">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <AppTopbar title={title} />
          <main className="flex-1 p-6">
            <div className="animate-fade-up">{children}</div>
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
