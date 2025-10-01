export type AdminUserRecord = {
  id: string;
  name: string;
  email: string;
  status: "active" | "suspended" | "invited";
  roles: string[];
  createdAt: string;
};

export const mockAdminUsers: AdminUserRecord[] = [
  {
    id: "u_001",
    name: "Alex Chen",
    email: "alex.chen@example.com",
    status: "active",
    roles: ["user"],
    createdAt: "2024-01-05T10:00:00Z",
  },
  {
    id: "u_002",
    name: "Maria Garcia",
    email: "maria.garcia@example.com",
    status: "active",
    roles: ["moderator"],
    createdAt: "2024-02-12T12:30:00Z",
  },
  {
    id: "u_003",
    name: "Ravi Kumar",
    email: "ravi.kumar@example.com",
    status: "invited",
    roles: ["support_agent"],
    createdAt: "2024-03-20T09:15:00Z",
  },
  {
    id: "u_004",
    name: "Aisha Al Mansoori",
    email: "aisha.m@example.com",
    status: "suspended",
    roles: ["user"],
    createdAt: "2024-04-02T14:45:00Z",
  },
];


