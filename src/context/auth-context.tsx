"use client";

import React, { createContext, useContext, useMemo, useState, useCallback } from "react";

export type AdminRole =
  | "super_admin"
  | "platform_admin"
  | "product_manager"
  | "moderator"
  | "support_agent"
  | "auditor";

export type PermissionToken =
  | "users:view"
  | "users:create"
  | "users:update"
  | "users:delete"
  | "users:export"
  | "rbac:assign_roles"
  | "settings:view"
  | "settings:update";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  roles: AdminRole[];
};

type AuthContextValue = {
  adminUser: AdminUser | null;
  isAuthenticated: boolean;
  hasRole: (role: AdminRole) => boolean;
  can: (permission: PermissionToken) => boolean;
  signInAsDemoAdmin: () => void;
  signOut: () => void;
};

const ALL_PERMISSIONS: Record<AdminRole, PermissionToken[]> = {
  super_admin: [
    "users:view",
    "users:create",
    "users:update",
    "users:delete",
    "users:export",
    "rbac:assign_roles",
    "settings:view",
    "settings:update",
  ],
  platform_admin: [
    "users:view",
    "users:update",
    "users:export",
    "settings:view",
  ],
  product_manager: ["users:view", "users:export", "settings:view"],
  moderator: ["users:view"],
  support_agent: ["users:view", "users:update"],
  auditor: ["users:view", "users:export"],
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  const isAuthenticated = !!adminUser;

  const permissions = useMemo(() => {
    if (!adminUser) return new Set<PermissionToken>();
    const tokens = adminUser.roles.flatMap((r) => ALL_PERMISSIONS[r]);
    return new Set(tokens);
  }, [adminUser]);

  const hasRole = useCallback(
    (role: AdminRole) => !!adminUser?.roles.includes(role),
    [adminUser]
  );

  const can = useCallback(
    (permission: PermissionToken) => permissions.has(permission),
    [permissions]
  );

  const signInAsDemoAdmin = useCallback(() => {
    setAdminUser({
      id: "demo-admin-1",
      name: "Demo Admin",
      email: "admin@example.com",
      roles: ["super_admin"],
    });
  }, []);

  const signOut = useCallback(() => setAdminUser(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({ adminUser, isAuthenticated, hasRole, can, signInAsDemoAdmin, signOut }),
    [adminUser, isAuthenticated, hasRole, can, signInAsDemoAdmin, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function useAuthOptional() {
  return useContext(AuthContext);
}


