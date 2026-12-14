"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [error, setError] = useState("");

  async function requestToken(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const data = await api<{ message: string; token?: string }>(
        "/api/auth/forgot-password",
        {
          method: "POST",
          body: JSON.stringify({ email }),
          auth: false,
        }
      );
      setMessage(data.message);
      if (data.token) {
        setResetToken(data.token);
        setToken(data.token);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    }
  }

  async function resetPassword(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await api("/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, newPassword }),
        auth: false,
      });
      setMessage("Password updated. You can sign in now.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reset failed");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-lg space-y-6 p-2">
        <CardHeader>
          <CardTitle>Reset password</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <form onSubmit={requestToken} className="space-y-3">
            <label className="block text-sm font-semibold">
              Email
              <Input
                className="mt-1.5"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <Button type="submit" className="w-full">
              Generate reset token (local stub)
            </Button>
          </form>

          {resetToken ? (
            <p className="break-all rounded-xl bg-[var(--accent)] p-3 text-xs">
              Stub token: {resetToken}
            </p>
          ) : null}

          <form onSubmit={resetPassword} className="space-y-3">
            <label className="block text-sm font-semibold">
              Token
              <Input
                className="mt-1.5"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                required
              />
            </label>
            <label className="block text-sm font-semibold">
              New password
              <Input
                className="mt-1.5"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={8}
                required
              />
            </label>
            <Button type="submit" variant="secondary" className="w-full">
              Update password
            </Button>
          </form>

          {message ? <p className="text-sm text-[var(--success)]">{message}</p> : null}
          {error ? <p className="text-sm text-[var(--danger)]">{error}</p> : null}

          <p className="text-center text-sm">
            <Link href="/login" className="font-semibold text-[var(--primary)]">
              Back to login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
