"use client";

import { useMemo, useState } from "react";
import { mockAdminUsers, type AdminUserRecord } from "@/lib/mock-admin-users";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectTrigger, SelectContent, SelectValue, SelectItem } from "@/components/ui/select";
import { useAuth } from "@/context/auth-context";

function exportCsv(rows: AdminUserRecord[]) {
  const header = ["id", "name", "email", "status", "roles", "createdAt"]; 
  const body = rows.map(r => [r.id, r.name, r.email, r.status, r.roles.join("|"), r.createdAt]);
  const csv = [header, ...body].map(cols => cols.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "users.csv"; a.click();
  URL.revokeObjectURL(url);
}

export default function AdminUsersPage() {
  const { can } = useAuth();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [rows, setRows] = useState<AdminUserRecord[]>(mockAdminUsers);

  const filtered = useMemo(() => {
    return rows.filter(r => {
      const matchesQuery = !query || [r.name, r.email].some(v => v.toLowerCase().includes(query.toLowerCase()));
      const matchesStatus = status === "all" || r.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [rows, query, status]);

  const allVisibleSelected = filtered.length > 0 && filtered.every(r => selectedIds.has(r.id));
  const someVisibleSelected = filtered.some(r => selectedIds.has(r.id));

  const toggleSelectAllVisible = () => {
    const next = new Set(selectedIds);
    if (allVisibleSelected) filtered.forEach(r => next.delete(r.id));
    else filtered.forEach(r => next.add(r.id));
    setSelectedIds(next);
  };

  const removeSelected = () => {
    if (!can("users:delete")) return;
    setRows(prev => prev.filter(r => !selectedIds.has(r.id)));
    setSelectedIds(new Set());
  };

  const suspendSelected = () => {
    setRows(prev => prev.map(r => selectedIds.has(r.id) ? { ...r, status: "suspended" } : r));
  };

  const addUser = (user: Omit<AdminUserRecord, "id" | "createdAt">) => {
    if (!can("users:create")) return;
    const id = `u_${Math.random().toString(36).slice(2, 8)}`;
    const createdAt = new Date().toISOString();
    setRows(prev => [{ id, createdAt, ...user }, ...prev]);
  };

  const updateUser = (id: string, patch: Partial<AdminUserRecord>) => {
    if (!can("users:update")) return;
    setRows(prev => prev.map(r => r.id === id ? { ...r, ...patch } : r));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          <Input placeholder="Search name or email" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="invited">Invited</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => exportCsv(filtered)} disabled={!can("users:export")}>Export CSV</Button>
          <NewUserDialog onCreate={addUser} disabled={!can("users:create")} />
          <Button variant="destructive" onClick={removeSelected} disabled={!can("users:delete") || selectedIds.size === 0}>Delete</Button>
          <Button variant="secondary" onClick={suspendSelected} disabled={selectedIds.size === 0}>Suspend</Button>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <Checkbox checked={allVisibleSelected} onCheckedChange={toggleSelectAllVisible} aria-label="Select all" indeterminate={!allVisibleSelected && someVisibleSelected} />
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Roles</TableHead>
            <TableHead className="w-32">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((r) => (
            <TableRow key={r.id} data-state={selectedIds.has(r.id) ? "selected" : undefined}>
              <TableCell>
                <Checkbox checked={selectedIds.has(r.id)} onCheckedChange={(v) => {
                  const next = new Set(selectedIds);
                  if (v) next.add(r.id); else next.delete(r.id);
                  setSelectedIds(next);
                }} />
              </TableCell>
              <TableCell className="font-medium">{r.name}</TableCell>
              <TableCell>{r.email}</TableCell>
              <TableCell className="capitalize">{r.status}</TableCell>
              <TableCell>{r.roles.join(", ")}</TableCell>
              <TableCell>
                <EditUserDialog record={r} onSave={(patch) => updateUser(r.id, patch)} disabled={!can("users:update")} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function NewUserDialog({ onCreate, disabled }: { onCreate: (user: Omit<AdminUserRecord, "id" | "createdAt">) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button disabled={disabled}>New User</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create user</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <Input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger><SelectValue placeholder="Role" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="user">User</SelectItem>
              <SelectItem value="moderator">Moderator</SelectItem>
              <SelectItem value="support_agent">Support Agent</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => { onCreate({ name, email, roles: [role], status: "active" }); setOpen(false); setName(""); setEmail(""); }}>Create</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function EditUserDialog({ record, onSave, disabled }: { record: AdminUserRecord; onSave: (patch: Partial<AdminUserRecord>) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(record.name);
  const [email, setEmail] = useState(record.email);
  const [status, setStatus] = useState<string>(record.status);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" disabled={disabled}>Edit</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit user</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} />
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="invited">Invited</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => { onSave({ name, email, status: status as AdminUserRecord["status"] }); setOpen(false); }}>Save</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}


