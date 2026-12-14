"use client";

import { useEffect, useState } from "react";
import { MetricCard } from "@/components/ui/metric-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { useAuthStore } from "@/stores/auth-store";
import { api, type DashboardMetrics } from "@/lib/api";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function DashboardPage() {
  const { user, currentOrg } = useAuthStore();
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentOrg?.id) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await api<DashboardMetrics>(
          `/api/organizations/${currentOrg.id}/dashboard`
        );
        if (!cancelled) setMetrics(data);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load dashboard");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [currentOrg?.id]);

  const m = metrics;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Badge>Phase 3 · Dashboard</Badge>
          <h2 className="mt-2 text-2xl font-extrabold">
            {currentOrg?.name ?? "Business"} overview
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Welcome, {user?.fullName}. Live metrics from your organization data.
          </p>
        </div>
        <Badge className="bg-[var(--card)] text-[var(--foreground)]">
          {loading ? "Loading…" : `${m?.connectedPlatforms ?? 0} platforms connected`}
        </Badge>
      </div>

      {error ? (
        <Card>
          <CardContent className="p-5 text-sm text-[var(--danger)]">{error}</CardContent>
        </Card>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total Leads"
          value={loading ? "—" : (m?.totalLeads ?? 0)}
          hint={m?.newLeadsToday ? `+${m.newLeadsToday} today` : undefined}
        />
        <MetricCard label="Contacts" value={loading ? "—" : (m?.totalContacts ?? 0)} />
        <MetricCard
          label="Conversations"
          value={loading ? "—" : (m?.totalConversations ?? 0)}
          hint={m?.unreadMessages ? `${m.unreadMessages} unread` : undefined}
        />
        <MetricCard
          label="Business Health"
          value={loading ? "—" : `${m?.businessHealthScore ?? 0}/100`}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Pending follow-ups" value={loading ? "—" : (m?.pendingFollowUps ?? 0)} />
        <MetricCard
          label="Conversion rate"
          value={loading ? "—" : `${m?.conversionRate ?? 0}%`}
        />
        <MetricCard
          label="Total ad spend"
          value={loading ? "—" : formatCurrency(m?.totalAdSpend ?? 0)}
        />
        <MetricCard
          label="Reviews"
          value={loading ? "—" : (m?.totalReviews ?? 0)}
          hint={m?.averageRating ? `Avg ${m.averageRating}★` : undefined}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent>
            {!loading && m?.recentActivities?.length ? (
              <ul className="space-y-3">
                {m.recentActivities.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm"
                  >
                    <p className="font-semibold">{item.action}</p>
                    <p className="text-xs text-[var(--muted)]">
                      {item.user?.fullName ?? "System"} ·{" "}
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="No recent activity"
                description="Audit events and integration actions will appear here as your team works in CentralHub."
              />
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            {!loading && m?.aiRecommendations?.length ? (
              <ul className="space-y-3">
                {m.aiRecommendations.map((rec) => (
                  <li
                    key={rec.id}
                    className="rounded-xl border border-[var(--border)] px-3 py-2"
                  >
                    <PriorityLabel priority={rec.priority} />
                    <p className="mt-1 font-semibold">{rec.title}</p>
                    <p className="text-sm text-[var(--muted)]">{rec.summary}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="AI Growth Engine coming in Phase 6"
                description="Recommendations will be grounded in authorized tenant data only."
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PriorityLabel({ priority }: { priority: string }) {
  const label =
    priority === "high" ? "High priority" : priority === "medium" ? "Medium" : "Info";
  return (
    <span className="text-xs font-bold uppercase tracking-wide text-[var(--primary)]">
      {label}
    </span>
  );
}