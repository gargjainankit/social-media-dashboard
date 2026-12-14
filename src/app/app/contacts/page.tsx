"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { api } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";

type ContactRow = {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  source: string | null;
  tags: string[];
  updatedAt: string;
  assignedTo?: { fullName: string } | null;
};

type ContactsResponse = {
  items: ContactRow[];
  total: number;
  page: number;
  totalPages: number;
};

export default function ContactsPage() {
  const { currentOrg } = useAuthStore();
  const [data, setData] = useState<ContactsResponse | null>(null);
  const [q, setQ] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    source: "manual",
  });

  const load = useCallback(async () => {
    if (!currentOrg?.id) return;
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search) params.set("q", search);
      const res = await api<ContactsResponse>(
        `/api/organizations/${currentOrg.id}/contacts?${params}`
      );
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load contacts");
    } finally {
      setLoading(false);
    }
  }, [currentOrg?.id, search]);

  useEffect(() => {
    void load();
  }, [load]);

  const createContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentOrg?.id) return;
    setBusy(true);
    setError(null);
    try {
      await api(`/api/organizations/${currentOrg.id}/contacts`, {
        method: "POST",
        body: JSON.stringify(form),
      });
      setForm({ name: "", email: "", phone: "", source: "manual" });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Create failed");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!currentOrg?.id || !confirm("Delete this contact?")) return;
    try {
      await api(`/api/organizations/${currentOrg.id}/contacts/${id}`, {
        method: "DELETE",
      });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add contact</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={createContact}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            <Input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <Input
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <Input
              placeholder="Source"
              value={form.source}
              onChange={(e) => setForm({ ...form, source: e.target.value })}
            />
            <Button type="submit" disabled={busy}>
              {busy ? "Saving…" : "Create"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <Input
          className="max-w-sm"
          placeholder="Search name, email, phone…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") setSearch(q);
          }}
        />
        <Button variant="secondary" onClick={() => setSearch(q)}>
          Search
        </Button>
        {data ? (
          <span className="text-sm text-[var(--muted-foreground)]">
            {data.total} contacts
          </span>
        ) : null}
      </div>

      {error ? (
        <p className="text-sm text-[var(--danger)]">{error}</p>
      ) : null}

      {loading ? (
        <p className="text-sm text-[var(--muted-foreground)]">Loading…</p>
      ) : !data?.items.length ? (
        <EmptyState
          title="No contacts yet"
          description="Create a contact or adjust your search."
        />
      ) : (
        <div className="grid gap-3">
          {data.items.map((c) => (
            <Card key={c.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold">{c.name || "Unnamed"}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    {[c.email, c.phone].filter(Boolean).join(" · ") || "—"}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {c.source ? <Badge>{c.source}</Badge> : null}
                    {c.tags.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {c.assignedTo ? (
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {c.assignedTo.fullName}
                    </span>
                  ) : null}
                  <Button variant="ghost" size="sm" onClick={() => void remove(c.id)}>
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}