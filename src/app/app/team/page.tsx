"use client";

import { useEffect, useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Member = {
  id: string;
  role: string;
  status: string;
  user: { id: string; email: string; fullName: string; phone: string | null };
};

export default function TeamPage() {
  const { currentOrg } = useAuthStore();
  const [members, setMembers] = useState<Member[]>([]);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("AGENT");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    if (!currentOrg?.id) return;
    setLoading(true);
    try {
      const data = await api<Member[]>(
        `/api/organizations/${currentOrg.id}/members`,
        { orgId: currentOrg.id }
      );
      setMembers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load team");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentOrg?.id]);

  async function invite(e: FormEvent) {
    e.preventDefault();
    if (!currentOrg?.id) return;
    setMessage("");
    setError("");
    try {
      const res = await api<{
        invited?: boolean;
        message?: string;
        invitation?: { token: string };
      }>(`/api/organizations/${currentOrg.id}/invitations`, {
        method: "POST",
        orgId: currentOrg.id,
        body: JSON.stringify({ email, role }),
      });
      setEmail("");
      setMessage(
        res.invited
          ? res.message ||
              `Invitation created. Token: ${res.invitation?.token ?? ""}`
          : "Existing user added to the organization."
      );
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invite failed");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge>Phase 2</Badge>
        <h2 className="mt-2 text-2xl font-extrabold">Team & permissions</h2>
        <p className="text-sm text-[var(--muted)]">
          Invite owners, managers and agents. Email delivery is stubbed locally.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invite member</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={invite}
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
          >
            <label className="flex-1 text-sm font-semibold">
              Email
              <Input
                className="mt-1.5"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="text-sm font-semibold">
              Role
              <select
                className="mt-1.5 flex h-10 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 text-sm"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="AGENT">Agent</option>
                <option value="MANAGER">Manager</option>
                <option value="OWNER">Owner</option>
              </select>
            </label>
            <Button type="submit">Invite</Button>
          </form>
          {message ? (
            <p className="mt-3 text-sm text-[var(--success)]">{message}</p>
          ) : null}
          {error ? (
            <p className="mt-3 text-sm text-[var(--danger)]">{error}</p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Members</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-sm text-[var(--muted)]">Loading…</p>
          ) : (
            <div className="overflow-hidden rounded-xl border border-[var(--border)]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--accent)] text-[var(--muted)]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Name</th>
                    <th className="px-4 py-3 font-semibold">Email</th>
                    <th className="px-4 py-3 font-semibold">Role</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.id} className="border-t border-[var(--border)]">
                      <td className="px-4 py-3 font-semibold">{m.user.fullName}</td>
                      <td className="px-4 py-3">{m.user.email}</td>
                      <td className="px-4 py-3">{m.role}</td>
                      <td className="px-4 py-3">{m.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
