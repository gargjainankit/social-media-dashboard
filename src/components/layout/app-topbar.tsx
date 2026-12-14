"use client";

import { Bell, Moon, Search, Sun } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/auth-store";

export function AppTopbar({ title }: { title: string }) {
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const { user, currentOrg, organizations, setCurrentOrg, logout } =
    useAuthStore();

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--card)_88%,transparent)] px-6 py-3 backdrop-blur">
      <div>
        <h1 className="text-lg font-bold">{title}</h1>
        <p className="text-xs text-[var(--muted)]">
          {currentOrg?.name ?? "Workspace"} · {currentOrg?.role ?? "—"}
        </p>
      </div>

      <div className="relative ml-auto hidden w-64 md:block">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
        <Input className="pl-9" placeholder="Search…" />
      </div>

      {organizations.length > 0 ? (
        <select
          className="h-9 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 text-sm"
          value={currentOrg?.id ?? ""}
          onChange={(e) => {
            const org = organizations.find((o) => o.id === e.target.value);
            if (org) setCurrentOrg(org);
          }}
        >
          {organizations.map((org) => (
            <option key={org.id} value={org.id}>
              {org.name}
            </option>
          ))}
        </select>
      ) : null}

      <Button
        variant="secondary"
        size="sm"
        type="button"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
      <Button variant="secondary" size="sm" type="button">
        <Bell className="h-4 w-4" />
      </Button>

      <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-2 py-1.5">
        <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#a78bfa] to-[#5b2d9e] text-xs font-bold text-white">
          {user?.fullName?.slice(0, 1) ?? "U"}
        </div>
        <div className="hidden sm:block">
          <p className="text-xs font-semibold">{user?.fullName}</p>
          <button
            type="button"
            className="text-[11px] text-[var(--muted)] hover:text-[var(--primary)]"
            onClick={async () => {
              await logout();
              router.replace("/login");
            }}
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
