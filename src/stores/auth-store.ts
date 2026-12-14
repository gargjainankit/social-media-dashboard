"use client";

import { create } from "zustand";
import {
  api,
  clearTokens,
  setOrgId,
  setTokens,
  type Organization,
  type User,
} from "@/lib/api";

type AuthState = {
  user: User | null;
  organizations: Organization[];
  currentOrg: Organization | null;
  loading: boolean;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    email: string;
    password: string;
    fullName: string;
    organizationName: string;
    industry?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  setCurrentOrg: (org: Organization) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  organizations: [],
  currentOrg: null,
  loading: true,
  hydrated: false,

  hydrate: async () => {
    try {
      const token = localStorage.getItem("ch_access_token");
      if (!token) {
        set({ loading: false, hydrated: true, user: null });
        return;
      }
      const data = await api<{ user: User; organizations: Organization[] }>(
        "/api/auth/me"
      );
      const saved = localStorage.getItem("ch_org_id");
      const current =
        data.organizations.find((o) => o.id === saved) ??
        data.organizations[0] ??
        null;
      if (current) setOrgId(current.id);
      set({
        user: data.user,
        organizations: data.organizations,
        currentOrg: current,
        loading: false,
        hydrated: true,
      });
    } catch {
      clearTokens();
      set({
        user: null,
        organizations: [],
        currentOrg: null,
        loading: false,
        hydrated: true,
      });
    }
  },

  login: async (email, password) => {
    const data = await api<{
      accessToken: string;
      refreshToken: string;
      user: User;
      organizations: Organization[];
    }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      auth: false,
    });
    setTokens(data.accessToken, data.refreshToken);
    const current = data.organizations[0] ?? null;
    if (current) setOrgId(current.id);
    set({
      user: data.user,
      organizations: data.organizations,
      currentOrg: current,
      hydrated: true,
      loading: false,
    });
  },

  register: async (payload) => {
    const data = await api<{
      accessToken: string;
      refreshToken: string;
      user: User;
      organization: Organization;
    }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
      auth: false,
    });
    setTokens(data.accessToken, data.refreshToken);
    const org = { ...data.organization, role: "OWNER" };
    setOrgId(org.id);
    set({
      user: data.user,
      organizations: [org],
      currentOrg: org,
      hydrated: true,
      loading: false,
    });
  },

  logout: async () => {
    const refreshToken = localStorage.getItem("ch_refresh_token");
    try {
      if (refreshToken) {
        await api("/api/auth/logout", {
          method: "POST",
          body: JSON.stringify({ refreshToken }),
          auth: false,
        });
      }
    } catch {
      // ignore
    }
    clearTokens();
    set({ user: null, organizations: [], currentOrg: null });
  },

  setCurrentOrg: (org) => {
    setOrgId(org.id);
    set({ currentOrg: org });
  },
}));
