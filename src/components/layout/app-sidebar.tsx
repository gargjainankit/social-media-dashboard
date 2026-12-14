"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  ChartColumn,
  Inbox,
  LayoutDashboard,
  Megaphone,
  Plug,
  Settings,
  Sparkles,
  Star,
  Users,
  Workflow,
  Contact,
  UserRoundCog,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/inbox", label: "Inbox", icon: Inbox },
  { href: "/app/contacts", label: "Contacts", icon: Contact },
  { href: "/app/leads", label: "Leads", icon: Users },
  { href: "/app/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/app/reviews", label: "Reviews", icon: Star },
  { href: "/app/integrations", label: "Integrations", icon: Plug },
  { href: "/app/automations", label: "Automations", icon: Workflow },
  { href: "/app/ai", label: "AI Tools", icon: Bot },
  { href: "/app/analytics", label: "Analytics", icon: ChartColumn },
  { href: "/app/team", label: "Team", icon: UserRoundCog },
  { href: "/app/settings", label: "Settings", icon: Settings },
  { href: "/design-system", label: "Design System", icon: Sparkles },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-[250px] shrink-0 flex-col bg-[linear-gradient(180deg,var(--sidebar),var(--sidebar-2))] px-3 py-5 text-white">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#5b2d9e] text-sm font-extrabold shadow-lg">
          C
        </div>
        <div>
          <p className="text-sm font-extrabold">CentralHub AI</p>
          <p className="text-[11px] text-white/55">Phase 4 · Inbox & CRM</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const active =
            link.href === "/app"
              ? pathname === "/app"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white",
                active && "bg-[var(--primary)] text-white shadow-lg shadow-black/20"
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
