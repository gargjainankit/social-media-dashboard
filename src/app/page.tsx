import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const CONTACT_EMAIL = "9927akshay@gmail.com";

const features = [
  {
    title: "Unified Inbox",
    body: "Reply to WhatsApp, Instagram, Messenger, and comments from one workspace. Assign chats, add notes, and use AI reply drafts.",
  },
  {
    title: "CRM & Leads",
    body: "Central contacts, lead pipeline, follow-ups, and conversion tracking — with a clear customer journey across channels.",
  },
  {
    title: "Meta Ads Insights",
    body: "Track spend, clicks, CTR, and cost-per-lead without living inside Ads Manager every day.",
  },
  {
    title: "Google Reviews",
    body: "Monitor ratings, suggest professional replies with AI, and improve your online reputation.",
  },
  {
    title: "AI Growth Engine",
    body: "Recover lost leads, understand customer sentiment, and get actionable business recommendations.",
  },
  {
    title: "Automations",
    body: "Trigger workflows when leads arrive or messages come in — assign, notify, and follow up automatically.",
  },
];

const modules = [
  ["01", "Dashboard", "Health score, leads, chats, reviews"],
  ["02", "Inbox", "Realtime multi-channel conversations"],
  ["03", "Contacts", "Central customer database"],
  ["04", "Leads", "Pipeline from New to Converted"],
  ["05", "Campaigns", "Meta ads performance"],
  ["06", "Reviews", "Google reputation management"],
  ["07", "Integrations", "WhatsApp, Meta, Google"],
  ["08", "AI Tools", "Assistant, replies, growth tips"],
];

const audience = [
  "Digital Marketing Agencies",
  "Dental & Healthcare Clinics",
  "Restaurants & Hotels",
  "Real Estate Teams",
  "Salons & Beauty Brands",
  "Local Services & SMEs",
];

export default function MarketingHomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#faf8ff]">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-[#c4b5fd]/40 blur-3xl" />
        <div className="absolute top-32 -right-24 h-[380px] w-[380px] rounded-full bg-[#f0abfc]/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[280px] w-[280px] rounded-full bg-[#a78bfa]/20 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#5b2d9e] text-sm font-extrabold text-white shadow-lg shadow-purple-900/25">
              C
            </div>
            <span className="text-lg font-extrabold tracking-tight text-[var(--foreground)]">
              CentralHub AI
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[var(--muted)] lg:flex">
            <a href="#features" className="hover:text-[var(--primary)]">
              Features
            </a>
            <a href="#modules" className="hover:text-[var(--primary)]">
              Product
            </a>
            <a href="#who" className="hover:text-[var(--primary)]">
              Who it’s for
            </a>
            <a href="#contact" className="hover:text-[var(--primary)]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-xl px-3 py-2 text-sm font-bold text-[var(--foreground)] sm:px-4"
            >
              Login
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        id="top"
        className="marketing-grid mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 md:px-6 lg:grid-cols-2 lg:pt-16 lg:pb-20"
      >
        <div className="animate-fade-up">
          <Badge className="bg-white shadow-sm">
            AI Marketing · CRM · Business Growth
          </Badge>
          <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[3.5rem]">
            CentralHub AI
          </h1>
          <p className="mt-3 text-xl font-semibold text-[var(--primary)] sm:text-2xl">
            One platform for customers, marketing, conversations & growth
          </p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
            Stop juggling WhatsApp, Instagram, Meta Ads, and Google Reviews.
            CentralHub AI brings them into one dashboard, helps your team reply
            faster, and turns conversations into revenue.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register">
              <Button size="lg">Start Free Trial</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="secondary">
                Login to App
              </Button>
            </Link>
          </div>

          <p className="mt-5 text-sm text-[var(--muted)]">
            Demo:{" "}
            <span className="font-semibold text-[var(--foreground)]">
              owner@demo.clinic
            </span>{" "}
            / Password123!
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {["WhatsApp", "Facebook", "Instagram", "Google Reviews", "Meta Ads"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-bold text-[var(--foreground)] shadow-sm"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="animate-float absolute -top-3 left-4 z-10 rounded-2xl bg-[#1877F2] px-3 py-2 text-xs font-bold text-white shadow-xl">
            Facebook
          </div>
          <div className="animate-float absolute top-8 -right-1 z-10 rounded-2xl bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] px-3 py-2 text-xs font-bold text-white shadow-xl [animation-delay:.5s]">
            Instagram
          </div>
          <div className="animate-float absolute bottom-20 -left-3 z-10 rounded-2xl bg-[#25D366] px-3 py-2 text-xs font-bold text-white shadow-xl [animation-delay:.9s]">
            WhatsApp
          </div>
          <div className="animate-float absolute right-6 bottom-8 z-10 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-[#4285F4] shadow-xl [animation-delay:1.2s]">
            Google
          </div>

          <div className="rounded-[28px] border border-white/70 bg-white/70 p-3 shadow-2xl shadow-purple-900/10 backdrop-blur sm:p-4">
            <div className="rounded-[22px] bg-[linear-gradient(145deg,#1a0b2e,#3d2463_50%,#7c3aed)] p-5 text-white">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">Business Dashboard</p>
                  <p className="text-[11px] text-white/60">Live preview</p>
                </div>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold">
                  CentralHub
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["128", "Conversations"],
                  ["64", "Leads"],
                  ["18", "Reviews"],
                  ["92", "Health Score"],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-2xl bg-white/10 p-3 backdrop-blur">
                    <p className="text-2xl font-extrabold">{v}</p>
                    <p className="text-[11px] text-white/65">{l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl bg-white/10 p-3">
                <svg viewBox="0 0 300 78" className="h-20 w-full">
                  <defs>
                    <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#ddd6fe" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,55 C45,48 70,18 110,26 C150,34 170,12 210,18 C250,24 270,40 300,20 L300,78 L0,78 Z"
                    fill="url(#heroFill)"
                  />
                  <path
                    d="M0,55 C45,48 70,18 110,26 C150,34 170,12 210,18 C250,24 270,40 300,20"
                    fill="none"
                    stroke="#f5f3ff"
                    strokeWidth="3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="border-y border-[var(--border)] bg-white/70">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-[var(--primary)] uppercase">
              The problem
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[var(--foreground)] sm:text-4xl">
              Messages, leads, and ads get scattered
            </h2>
            <p className="mt-4 text-[var(--muted)]">
              Separate apps mean slow replies, missed follow-ups, and unclear ROI.
              Our philosophy is simple:{" "}
              <span className="font-bold text-[var(--foreground)]">
                Manage → Understand → Automate → Grow
              </span>
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              [
                "Scattered chats",
                "WhatsApp, Instagram, and Facebook live in different apps",
              ],
              [
                "Missed follow-ups",
                "Leads get buried in spreadsheets and inboxes",
              ],
              ["Blind ad spend", "You see clicks — not real revenue"],
            ].map(([t, d]) => (
              <Card key={t} className="text-center">
                <CardHeader>
                  <CardTitle className="text-lg">{t}</CardTitle>
                  <CardDescription>{d}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-16 md:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] text-[var(--primary)] uppercase">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Everything a growing business needs
          </h2>
          <p className="mt-3 text-[var(--muted)]">
            Omnichannel communication, CRM, marketing insights, and AI — in one
            SaaS platform built for Indian SMEs.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Card
              key={f.title}
              className="transition hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/10"
            >
              <CardHeader>
                <div className="mb-2 grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#8b5cf6] to-[#5b2d9e] text-sm font-extrabold text-white">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <CardTitle>{f.title}</CardTitle>
                <CardDescription className="leading-relaxed">{f.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* MODULES */}
      <section
        id="modules"
        className="bg-[linear-gradient(180deg,#2d1b4e,#1a0b2e)] py-16 text-white"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#c4b5fd] uppercase">
              Product modules
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Your full growth stack, one login
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map(([n, title, desc]) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:bg-white/10"
              >
                <p className="text-xs font-bold text-[#c4b5fd]">{n}</p>
                <h3 className="mt-2 text-lg font-extrabold">{title}</h3>
                <p className="mt-2 text-sm text-white/65">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/login">
              <Button
                size="lg"
                className="bg-white text-[var(--primary-dark)] hover:bg-white/90"
              >
                Open the app →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* WHO */}
      <section id="who" className="mx-auto max-w-6xl px-5 py-16 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[var(--primary)] uppercase">
              Built for India
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              From clinics to agencies
            </h2>
            <p className="mt-4 text-[var(--muted)]">
              Designed for Indian SMEs and local service businesses. Multi-tenant
              SaaS with isolated business data and role-based team access.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {audience.map((item) => (
              <Card
                key={item}
                className="flex min-h-[88px] items-center justify-center px-4 text-center text-sm font-bold"
              >
                <CardContent className="p-4">{item}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="border-y border-[var(--border)] bg-white/70">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-[var(--primary)] uppercase">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-extrabold">Set up in 6 steps</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {[
              "Sign up",
              "Connect channels",
              "Invite team",
              "Open dashboard",
              "Manage ops",
              "Automate & grow",
            ].map((step, i) => (
              <Card key={step} className="p-4 text-center">
                <div className="mx-auto mb-3 grid h-9 w-9 place-items-center rounded-full bg-[var(--primary)] text-sm font-extrabold text-white">
                  {i + 1}
                </div>
                <p className="text-sm font-bold">{step}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-5 py-16 md:px-6">
        <Card className="overflow-hidden lg:grid lg:grid-cols-2">
          <div className="bg-[linear-gradient(145deg,#2d1b4e,#7c3aed)] p-8 text-white sm:p-10">
            <p className="text-xs font-bold tracking-[0.18em] text-white/70 uppercase">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-extrabold">Let’s talk</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Demo requests, partnerships, custom setup, or feature ideas — email
              us directly. We’ll get back quickly.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-[var(--primary-dark)] shadow-lg transition hover:scale-[1.02]"
            >
              ✉ {CONTACT_EMAIL}
            </a>
            <p className="mt-6 text-xs text-white/55">
              India-first SaaS · Multi-tenant · Secure by design
            </p>
          </div>

          <div className="p-8 sm:p-10">
            <h3 className="text-xl font-extrabold">Quick info</h3>
            <ul className="mt-5 space-y-4 text-sm text-[var(--muted)]">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
                Product: CentralHub AI — marketing, CRM & growth OS
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
                Email:{" "}
                <a
                  className="font-bold text-[var(--primary)] hover:underline"
                  href={`mailto:${CONTACT_EMAIL}`}
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
                App access: Login or Register opens your dashboard instantly
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
                Demo workspace ready — try owner@demo.clinic
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register">
                <Button>Create account</Button>
              </Link>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <Button variant="secondary">Email us</Button>
              </a>
            </div>
          </div>
        </Card>
      </section>

      <footer className="border-t border-[var(--border)] bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-6">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#5b2d9e] text-xs font-extrabold text-white">
              C
            </div>
            <div>
              <p className="font-extrabold">CentralHub AI</p>
              <p className="text-xs text-[var(--muted)]">
                Manage customers, marketing & growth — one hub.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link href="/login" className="text-[var(--primary)] hover:underline">
              Login
            </Link>
            <Link href="/register" className="text-[var(--primary)] hover:underline">
              Register
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[var(--muted)] hover:text-[var(--primary)]"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
