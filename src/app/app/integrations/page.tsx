"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import {
  api,
  type ConnectedAccountRow,
  type IntegrationRow,
} from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";

const PROVIDER_LABELS: Record<string, string> = {
  WHATSAPP: "WhatsApp Business",
  META: "Meta (Facebook & Instagram)",
  GOOGLE: "Google Business Profile",
};

const PROVIDER_DESCRIPTIONS: Record<string, string> = {
  WHATSAPP: "Route inbound WhatsApp messages into the unified inbox.",
  META: "Connect Pages for Messenger, comments, and ad insights.",
  GOOGLE: "Sync locations, reviews, and local presence.",
};

type IntegrationsResponse = {
  integrations: IntegrationRow[];
  connectedAccounts: ConnectedAccountRow[];
};

type OAuthUrlResponse = {
  url: string;
  state: string;
  note: string;
};

export default function IntegrationsPage() {
  const { currentOrg } = useAuthStore();
  const [data, setData] = useState<IntegrationsResponse | null>(null);
  const [oauthPreview, setOauthPreview] = useState<Record<string, OAuthUrlResponse>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canManage =
    currentOrg?.role === "OWNER" || currentOrg?.role === "MANAGER" || !currentOrg?.role;

  const load = useCallback(async () => {
    if (!currentOrg?.id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api<IntegrationsResponse>(
        `/api/organizations/${currentOrg.id}/integrations`
      );
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load integrations");
    } finally {
      setLoading(false);
    }
  }, [currentOrg?.id]);

  useEffect(() => {
    void load();
  }, [load]);

  const connect = async (provider: string) => {
    if (!currentOrg?.id) return;
    setBusy(provider);
    setError(null);
    try {
      await api(`/api/organizations/${currentOrg.id}/integrations/${provider}/connect`, {
        method: "POST",
      });
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Connect failed");
    } finally {
      setBusy(null);
    }
  };

  const disconnect = async (provider: string) => {
    if (!currentOrg?.id) return;
    setBusy(provider);
    setError(null);
    try {
      await api(
        `/api/organizations/${currentOrg.id}/integrations/${provider}/disconnect`,
        { method: "POST" }
      );
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Disconnect failed");
    } finally {
      setBusy(null);
    }
  };

  const showOAuthUrl = async (provider: string) => {
    if (!currentOrg?.id) return;
    setBusy(`oauth-${provider}`);
    try {
      const res = await api<OAuthUrlResponse>(
        `/api/organizations/${currentOrg.id}/integrations/${provider}/oauth-url`
      );
      setOauthPreview((prev) => ({ ...prev, [provider]: res }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load OAuth URL");
    } finally {
      setBusy(null);
    }
  };

  const accountsByProvider = (provider: string) =>
    data?.connectedAccounts.filter((a) => a.provider === provider && a.isActive) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <Badge>Phase 3 · Integrations</Badge>
        <h2 className="mt-2 text-2xl font-extrabold">Integration Center</h2>
        <p className="text-sm text-[var(--muted)]">
          Connect WhatsApp, Meta, and Google. OAuth flows are stubbed for local development.
        </p>
      </div>

      {error ? (
        <Card>
          <CardContent className="p-4 text-sm text-[var(--danger)]">{error}</CardContent>
        </Card>
      ) : null}

      {loading ? (
        <EmptyState title="Loading integrations" description="Fetching provider status…" />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {(data?.integrations ?? []).map((integration) => {
            const provider = integration.provider;
            const accounts = accountsByProvider(provider);
            const connected = integration.status === "CONNECTED";
            const oauth = oauthPreview[provider];

            return (
              <Card key={integration.id}>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {PROVIDER_LABELS[provider] ?? provider}
                  </CardTitle>
                  <Badge>{integration.status}</Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-[var(--muted)]">
                    {PROVIDER_DESCRIPTIONS[provider]}
                  </p>

                  {accounts.length > 0 ? (
                    <ul className="space-y-1 text-xs text-[var(--muted)]">
                      {accounts.map((acc) => (
                        <li key={acc.id}>
                          {acc.name ?? acc.externalId}
                          {acc.metadata?.phone_number_id
                            ? ` · phone ${String(acc.metadata.phone_number_id)}`
                            : null}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="flex flex-wrap gap-2">
                    {canManage && !connected ? (
                      <Button
                        size="sm"
                        disabled={busy === provider}
                        onClick={() => void connect(provider)}
                      >
                        {busy === provider ? "Connecting…" : "Connect (stub)"}
                      </Button>
                    ) : null}
                    {canManage && connected ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={busy === provider}
                        onClick={() => void disconnect(provider)}
                      >
                        Disconnect
                      </Button>
                    ) : null}
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={busy === `oauth-${provider}`}
                      onClick={() => void showOAuthUrl(provider)}
                    >
                      OAuth URL stub
                    </Button>
                  </div>

                  {oauth ? (
                    <div className="rounded-lg bg-[var(--accent)]/40 p-3 text-xs break-all">
                      <p className="font-semibold">Stub authorize URL</p>
                      <p className="mt-1 text-[var(--muted)]">{oauth.url}</p>
                      <p className="mt-2 text-[var(--muted)]">state: {oauth.state}</p>
                      <p className="mt-1">{oauth.note}</p>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}