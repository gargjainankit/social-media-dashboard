"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import {
  LEAD_STATUSES,
  LEAD_STATUS_LABELS,
  type LeadStatus,
} from "@/lib/constants";
import { api } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";

type LeadRow = {
  id: string;
  title: string;
  status: LeadStatus;
  score: number;
  source: string | null;
  contact?: { name: string | null; phone: string | null } | null;
};

type PipelineColumn = {
  status: LeadStatus;
  count: number;
  leads: LeadRow[];
};

type PipelineResponse = {
  columns: PipelineColumn[];
};

export default function LeadsPage() {
  const { currentOrg } = useAuthStore();
  const [pipeline, setPipeline] = useState<PipelineResponse | null>(null);
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "">("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState("");

  const load = useCallback(async () => {
    if (!currentOrg?.id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api<PipelineResponse>(
        `/api/organizations/${currentOrg.id}/leads/pipeline`
      );
      setPipeline(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load leads");
    } finally {
      setLoading(false);
    }
  }, [currentOrg?.id]);

  useEffect(() => {
    void load();
  }, [load]);

  const createLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentOrg?.id || !title.trim()) return;
    setBusy(true);
    try {
      await api(`/api/organizations/${currentOrg.id}/leads`, {
        method: "POST",
        body: JSON.stringify({ title: title.trim(), source: "manual" }),
      });
      setTitle("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Create failed");
    } finally {
      setBusy(false);
    }
  };

  const updateStatus = async (leadId: string, status: LeadStatus) => {
    if (!currentOrg?.id) return;
    try {
      await api(`/api/organizations/${currentOrg.id}/leads/${leadId}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    }
  };

  const visibleColumns =
    pipeline?.columns.filter((col) =>
      statusFilter ? col.status === statusFilter : true
    ) ?? [];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>New lead</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={createLead} className="flex flex-wrap gap-3">
            <Input
              className="max-w-md flex-1"
              placeholder="Lead title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <Button type="submit" disabled={busy}>
              Create lead
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={statusFilter === "" ? "default" : "secondary"}
          onClick={() => setStatusFilter("")}
        >
          All columns
        </Button>
        {LEAD_STATUSES.map((s) => (
          <Button
            key={s}
            size="sm"
            variant={statusFilter === s ? "default" : "secondary"}
            onClick={() => setStatusFilter(s)}
          >
            {LEAD_STATUS_LABELS[s]}
          </Button>
        ))}
      </div>

      {error ? (
        <p className="text-sm text-[var(--danger)]">{error}</p>
      ) : null}

      {loading ? (
        <p className="text-sm text-[var(--muted-foreground)]">Loading…</p>
      ) : !visibleColumns.some((c) => c.leads.length) ? (
        <EmptyState
          title="No leads in this view"
          description="Create a lead or clear the status filter."
        />
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-2">
          {visibleColumns.map((col) => (
            <div
              key={col.status}
              className="min-w-[240px] flex-1 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-bold">
                  {LEAD_STATUS_LABELS[col.status]}
                </p>
                <Badge>{col.count}</Badge>
              </div>
              <div className="space-y-2">
                {col.leads.map((lead) => (
                  <Card key={lead.id}>
                    <CardContent className="space-y-2 p-3">
                      <p className="text-sm font-semibold">{lead.title}</p>
                      {lead.contact?.name ? (
                        <p className="text-xs text-[var(--muted-foreground)]">
                          {lead.contact.name}
                        </p>
                      ) : null}
                      <p className="text-xs">Score: {lead.score}</p>
                      <select
                        className="w-full rounded-lg border border-[var(--border)] bg-transparent px-2 py-1 text-xs"
                        value={lead.status}
                        onChange={(e) =>
                          void updateStatus(lead.id, e.target.value as LeadStatus)
                        }
                      >
                        {LEAD_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {LEAD_STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}