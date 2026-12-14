"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthStore } from "@/stores/auth-store";

export default function LoginPage() {
  const router = useRouter();
  const { login, user, hydrated } = useAuthStore();
  const [email, setEmail] = useState("owner@demo.clinic");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (hydrated && user) router.replace("/app");
  }, [hydrated, user, router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await login(email, password);
      router.push("/app");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-[linear-gradient(145deg,#1a0b2e,#7c3aed)] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <p className="text-xl font-extrabold">CentralHub AI</p>
          <h1 className="mt-16 max-w-md text-4xl font-extrabold leading-tight">
            Sign in to manage customers, conversations and growth
          </h1>
        </div>
        <p className="text-sm text-white/60">Demo: owner@demo.clinic / Password123!</p>
      </section>

      <section className="flex items-center justify-center px-6 py-12">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl">Welcome back</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="space-y-4">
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
              <label className="block text-sm font-semibold">
                Password
                <Input
                  className="mt-1.5"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </label>
              {error ? (
                <p className="text-sm text-[var(--danger)]">{error}</p>
              ) : null}
              <Button className="w-full" disabled={submitting} type="submit">
                {submitting ? "Signing in…" : "Sign in"}
              </Button>
            </form>
            <p className="mt-4 text-center text-sm text-[var(--muted)]">
              <Link href="/forgot-password" className="font-semibold text-[var(--primary)]">
                Forgot password?
              </Link>
            </p>
            <p className="mt-2 text-center text-sm text-[var(--muted)]">
              New here?{" "}
              <Link href="/register" className="font-semibold text-[var(--primary)]">
                Create account
              </Link>
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
