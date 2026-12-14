"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, loading, hydrated } = useAuthStore();

  useEffect(() => {
    if (hydrated && !loading && !user) {
      router.replace("/login");
    }
  }, [hydrated, loading, user, router]);

  if (!hydrated || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-[var(--muted)]">
        Loading workspace…
      </div>
    );
  }

  if (!user) return null;
  return <>{children}</>;
}
