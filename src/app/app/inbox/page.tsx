"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";

type ContactSummary = {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  tags: string[];
  notes?: string | null;
};

type MessageRow = {
  id: string;
  direction: "INBOUND" | "OUTBOUND";
  body: string | null;
  status: string;
  createdAt: string;
  metadata?: { internalNote?: boolean } | null;
};

type ConversationListItem = {
  id: string;
  channel: string;
  status: string;
  unreadCount: number;
  lastMessageAt: string | null;
  contact: ContactSummary | null;
  messages: MessageRow[];
};

type ConversationDetail = ConversationListItem & {
  messages: MessageRow[];
  contact: ContactSummary | null;
};

type ConversationsResponse = {
  items: ConversationListItem[];
};

const AI_SUGGESTIONS = [
  "Thanks for reaching out! How can we help you today?",
  "We have availability this week — would morning or afternoon work better?",
  "Happy to share our pricing guide. Which service are you interested in?",
];

export default function InboxPage() {
  const { currentOrg } = useAuthStore();
  const [list, setList] = useState<ConversationListItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<ConversationDetail | null>(null);
  const [composer, setComposer] = useState("");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadList = useCallback(async () => {
    if (!currentOrg?.id) return;
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      const res = await api<ConversationsResponse>(
        `/api/organizations/${currentOrg.id}/conversations?${params}`
      );
      setList(res.items);
      setSelectedId((prev) => prev ?? res.items[0]?.id ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load inbox");
    } finally {
      setLoading(false);
    }
  }, [currentOrg?.id, q]);

  const loadDetail = useCallback(
    async (conversationId: string) => {
      if (!currentOrg?.id) return;
      try {
        const res = await api<ConversationDetail>(
          `/api/organizations/${currentOrg.id}/conversations/${conversationId}`
        );
        setDetail(res);
        if (res.unreadCount > 0) {
          await api(
            `/api/organizations/${currentOrg.id}/conversations/${conversationId}`,
            {
              method: "PATCH",
              body: JSON.stringify({ markRead: true }),
            }
          );
          setList((prev) =>
            prev.map((c) =>
              c.id === conversationId ? { ...c, unreadCount: 0 } : c
            )
          );
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load conversation");
      }
    },
    [currentOrg?.id]
  );

  useEffect(() => {
    void loadList();
  }, [loadList]);

  useEffect(() => {
    if (selectedId) void loadDetail(selectedId);
  }, [selectedId, loadDetail]);

  const selectConversation = (id: string) => {
    setSelectedId(id);
  };

  const send = async () => {
    if (!currentOrg?.id || !selectedId || !composer.trim()) return;
    setSending(true);
    setError(null);
    try {
      const msg = await api<MessageRow>(
        `/api/organizations/${currentOrg.id}/conversations/${selectedId}/messages`,
        {
          method: "POST",
          body: JSON.stringify({ body: composer.trim() }),
        }
      );
      setComposer("");
      setDetail((prev) =>
        prev
          ? { ...prev, messages: [...prev.messages, msg] }
          : prev
      );
      await loadList();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Send failed");
    } finally {
      setSending(false);
    }
  };

  const contact = detail?.contact;

  return (
    <div className="flex h-[calc(100vh-8rem)] min-h-[520px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
      <aside className="flex w-[280px] shrink-0 flex-col border-r border-[var(--border)]">
        <div className="space-y-2 border-b border-[var(--border)] p-3">
          <div className="flex gap-2">
            <Input
              placeholder="Search…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && void loadList()}
            />
            <Button size="sm" variant="secondary" onClick={() => void loadList()}>
              Go
            </Button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {loading && !list.length ? (
            <p className="p-4 text-sm text-[var(--muted-foreground)]">Loading…</p>
          ) : !list.length ? (
            <EmptyState
              title="No conversations"
              description="Connect WhatsApp or use the dev webhook fixture."
            />
          ) : (
            list.map((c) => {
              const preview = c.messages[0]?.body;
              const active = c.id === selectedId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => selectConversation(c.id)}
                  className={cn(
                    "w-full border-b border-[var(--border)] px-3 py-3 text-left transition hover:bg-[var(--accent)]",
                    active && "bg-[var(--accent)]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold">
                      {c.contact?.name || c.contact?.phone || "Unknown"}
                    </p>
                    {c.unreadCount > 0 ? (
                      <Badge>{c.unreadCount}</Badge>
                    ) : null}
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {c.channel} · {c.status}
                  </p>
                  {preview ? (
                    <p className="mt-1 truncate text-xs">{preview}</p>
                  ) : null}
                </button>
              );
            })
          )}
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        {!detail ? (
          <InboxEmpty className="flex-1" />
        ) : (
          <>
            <header className="border-b border-[var(--border)] px-4 py-3">
              <p className="font-semibold">
                {contact?.name || contact?.phone || "Conversation"}
              </p>
              <p className="text-xs text-[var(--muted-foreground)]">
                {detail.channel} · {detail.status}
              </p>
            </header>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {detail.messages.map((m) => {
                const isNote = m.metadata?.internalNote;
                const outbound = m.direction === "OUTBOUND";
                return (
                  <div
                    key={m.id}
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3 py-2 text-sm",
                      isNote &&
                        "mx-auto max-w-full border border-dashed border-amber-400/50 bg-amber-500/10 text-center text-xs",
                      !isNote &&
                        outbound &&
                        "ml-auto bg-[var(--primary)] text-white",
                      !isNote &&
                        !outbound &&
                        "mr-auto bg-[var(--accent)]"
                    )}
                  >
                    {isNote ? <span className="font-semibold">Note · </span> : null}
                    {m.body}
                  </div>
                );
              })}
            </div>
            <div className="space-y-2 border-t border-[var(--border)] p-3">
              <div className="flex flex-wrap gap-2">
                {AI_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="rounded-full border border-[var(--border)] px-2 py-1 text-[10px] text-[var(--muted-foreground)] hover:bg-[var(--accent)]"
                    onClick={() => setComposer(s)}
                  >
                    AI suggest
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Write a reply…"
                  value={composer}
                  onChange={(e) => setComposer(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send();
                    }
                  }}
                />
                <Button onClick={() => void send()} disabled={sending}>
                  Send
                </Button>
              </div>
            </div>
          </>
        )}
        {error ? (
          <p className="px-3 pb-2 text-xs text-[var(--danger)]">{error}</p>
        ) : null}
      </section>

      <aside className="hidden w-[260px] shrink-0 flex-col border-l border-[var(--border)] p-4 lg:flex">
        <p className="mb-3 text-sm font-bold">Contact</p>
        {contact ? (
          <div className="space-y-2 text-sm">
            <p className="font-semibold">{contact.name || "—"}</p>
            <p className="text-[var(--muted-foreground)]">{contact.email || "—"}</p>
            <p className="text-[var(--muted-foreground)]">{contact.phone || "—"}</p>
            <div className="flex flex-wrap gap-1 pt-2">
              {contact.tags.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
            {contact.notes ? (
              <p className="pt-2 text-xs text-[var(--muted-foreground)]">
                {contact.notes}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="text-sm text-[var(--muted-foreground)]">No contact linked</p>
        )}
      </aside>
    </div>
  );
}

function InboxEmpty({ className }: { className?: string }) {
  return (
    <div className={cn("grid place-items-center", className)}>
      <EmptyState
        title="Select a conversation"
        description="Pick a thread from the left to read and reply."
      />
    </div>
  );
}