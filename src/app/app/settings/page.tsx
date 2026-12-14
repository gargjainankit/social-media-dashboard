"use client";

import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  const { currentOrg, user, setCurrentOrg, organizations } = useAuthStore();
  const [name, setName] = useState(currentOrg?.name ?? "");
  const [industry, setIndustry] = useState(currentOrg?.industry ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!currentOrg?.id) return;
    setMessage("");
    setError("");
    try {
      const organization = await api<{
        id: string;
        name: string;
        slug: string;
        industry: string | null;
      }>(`/api/organizations/${currentOrg.id}`, {
        method: "PATCH",
        orgId: currentOrg.id,
        body: JSON.stringify({ name, industry }),
      });
      const next = {
        ...currentOrg,
        name: organization.name,
        industry: organization.industry,
      };
      setCurrentOrg(next);
      setMessage("Organization updated.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge>Phase 2</Badge>
        <h2 className="mt-2 text-2xl font-extrabold">Organization settings</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            <span className="text-[var(--muted)]">Signed in as:</span>{" "}
            <strong>{user?.fullName}</strong> ({user?.email})
          </p>
          <p>
            <span className="text-[var(--muted)]">Role:</span>{" "}
            {currentOrg?.role ?? "—"}
          </p>
          <p>
            <span className="text-[var(--muted)]">Workspaces:</span>{" "}
            {organizations.length}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Business profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={save} className="max-w-lg space-y-3">
            <label className="block text-sm font-semibold">
              Name
              <Input
                className="mt-1.5"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className="block text-sm font-semibold">
              Industry
              <Input
                className="mt-1.5"
                value={industry ?? ""}
                onChange={(e) => setIndustry(e.target.value)}
              />
            </label>
            <Button type="submit">Save changes</Button>
          </form>
          {message ? (
            <p className="mt-3 text-sm text-[var(--success)]">{message}</p>
          ) : null}
          {error ? (
            <p className="mt-3 text-sm text-[var(--danger)]">{error}</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
