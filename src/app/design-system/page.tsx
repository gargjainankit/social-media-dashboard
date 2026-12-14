"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/ui/metric-card";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export default function DesignSystemPage() {
  const [tokens, setTokens] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/design-system/tokens`)
      .then(async (res) => {
        if (!res.ok) throw new Error("API not reachable");
        return res.json();
      })
      .then(setTokens)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-6 py-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Badge>Design System</Badge>
          <h1 className="mt-2 text-3xl font-extrabold">CentralHub UI Kit</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Reusable Phase 1 primitives (shadcn-style) + light/dark tokens.
          </p>
        </div>
        <Link href="/app">
          <Button variant="secondary">Back to app</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>API token contract</CardTitle>
          <CardDescription>
            Fetched from NestJS <code>/api/design-system/tokens</code>
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-sm text-[var(--danger)]">{error}</p>
          ) : (
            <pre className="overflow-auto rounded-xl bg-[var(--accent)] p-4 text-xs">
              {JSON.stringify(tokens, null, 2)}
            </pre>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Inputs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Business name" />
            <Input placeholder="Search contacts" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Sample metric" value={128} hint="+12% this week" />
        <MetricCard label="Health score" value={92} />
        <MetricCard label="Unread" value={7} />
      </div>

      <EmptyState
        title="Empty state pattern"
        description="Use this when a module has no records yet or an integration is disconnected."
      />
    </div>
  );
}
