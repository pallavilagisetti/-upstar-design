"use client";

import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";

export default function AdminHome() {
  const { adminUser, isAuthenticated, signInAsDemoAdmin, signOut } = useAuth();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Overview</h2>
          <p className="text-muted-foreground text-sm">Manage platform operations</p>
        </div>
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <span className="text-sm">{adminUser?.name}</span>
              <Button variant="outline" onClick={signOut}>Sign out</Button>
            </>
          ) : (
            <Button onClick={signInAsDemoAdmin}>Sign in as Demo Admin</Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-md border p-4">
          <div className="text-sm text-muted-foreground">Users</div>
          <div className="text-2xl font-semibold">Manage accounts</div>
        </div>
        <div className="rounded-md border p-4">
          <div className="text-sm text-muted-foreground">Settings</div>
          <div className="text-2xl font-semibold">RBAC & Feature Flags</div>
        </div>
      </div>
    </div>
  );
}


