const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export type User = {
  id: string;
  email: string;
  fullName: string;
  globalRole: string;
  phone?: string | null;
  emailVerifiedAt?: string | null;
};

export type Organization = {
  id: string;
  name: string;
  slug: string;
  role?: string;
  industry?: string | null;
};

type ApiOptions = RequestInit & {
  orgId?: string | null;
  auth?: boolean;
};

function getAccessToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ch_access_token");
}

function getRefreshToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ch_refresh_token");
}

export function setTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem("ch_access_token", accessToken);
  localStorage.setItem("ch_refresh_token", refreshToken);
}

export function clearTokens() {
  localStorage.removeItem("ch_access_token");
  localStorage.removeItem("ch_refresh_token");
  localStorage.removeItem("ch_org_id");
}

export function getOrgId() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ch_org_id");
}

export function setOrgId(orgId: string) {
  localStorage.setItem("ch_org_id", orgId);
}

async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  const res = await fetch(`${API_URL}/api/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) {
    clearTokens();
    return null;
  }

  const data = await res.json();
  setTokens(data.accessToken, data.refreshToken);
  return data.accessToken as string;
}

export type DashboardMetrics = {
  totalLeads: number;
  newLeadsToday: number;
  totalContacts: number;
  totalConversations: number;
  unreadMessages: number;
  totalReviews: number;
  averageRating: number;
  totalAdSpend: number;
  conversionRate: number;
  pendingFollowUps: number;
  businessHealthScore: number;
  connectedPlatforms: number;
  recentActivities: Array<{
    id: string;
    action: string;
    entityType: string | null;
    entityId: string | null;
    createdAt: string;
    user: { id: string; fullName: string; email: string } | null;
  }>;
  aiRecommendations: Array<{
    id: string;
    title: string;
    summary: string;
    priority: string;
  }>;
};

export type IntegrationRow = {
  id: string;
  provider: string;
  status: string;
  lastSyncAt: string | null;
  lastError: string | null;
};

export type ConnectedAccountRow = {
  id: string;
  provider: string;
  externalId: string;
  name: string | null;
  metadata: Record<string, unknown> | null;
  isActive: boolean;
};

export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (options.auth !== false) {
    const token = getAccessToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }

  const orgId = options.orgId === undefined ? getOrgId() : options.orgId;
  if (orgId) headers.set("X-Organization-Id", orgId);

  let res = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (res.status === 401 && options.auth !== false) {
    const next = await refreshAccessToken();
    if (next) {
      headers.set("Authorization", `Bearer ${next}`);
      res = await fetch(`${API_URL}${path}`, { ...options, headers });
    }
  }

  if (res.status === 204) return undefined as T;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = Array.isArray(data?.message)
      ? data.message.join(", ")
      : data?.message || data?.error || "Request failed";
    throw new Error(msg);
  }
  return data as T;
}
