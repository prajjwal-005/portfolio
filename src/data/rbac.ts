// FlowBoard's RBAC test matrix, copied from tests/integration/rbac.http.test.ts in the
// FlowBoard repo: 15 endpoints × 5 roles = 75 cases, plus 1 that checks every endpoint
// returns 401 without a login cookie. That makes the 76. Anyone not in `allowed` gets 403.

export const roles = ["Owner", "Admin", "Member", "Viewer", "Outsider"] as const;
export type RoleName = (typeof roles)[number];

const ALL: RoleName[] = ["Owner", "Admin", "Member", "Viewer"];
const STAFF: RoleName[] = ["Owner", "Admin"];
const CONTRIB: RoleName[] = ["Owner", "Admin", "Member"];

export const rbacEndpoints: { method: string; target: string; allowed: RoleName[]; ok: number }[] = [
  { method: "GET", target: "board", allowed: ALL, ok: 200 },
  { method: "PATCH", target: "board", allowed: STAFF, ok: 200 },
  { method: "DELETE", target: "board", allowed: ["Owner"], ok: 200 },
  { method: "POST", target: "column", allowed: STAFF, ok: 201 },
  { method: "PATCH", target: "column", allowed: STAFF, ok: 200 },
  { method: "DELETE", target: "column", allowed: STAFF, ok: 200 },
  { method: "POST", target: "task", allowed: CONTRIB, ok: 201 },
  { method: "PATCH", target: "task the owner created", allowed: STAFF, ok: 200 },
  { method: "PATCH", target: "task the member created", allowed: CONTRIB, ok: 200 },
  { method: "DELETE", target: "task", allowed: STAFF, ok: 200 },
  { method: "POST", target: "assignee", allowed: STAFF, ok: 201 },
  { method: "POST", target: "subtask on the owner's task", allowed: CONTRIB, ok: 201 },
  { method: "PATCH", target: "subtask on the owner's task", allowed: STAFF, ok: 200 },
  { method: "DELETE", target: "subtask on the owner's task", allowed: STAFF, ok: 200 },
  { method: "POST", target: "comment", allowed: CONTRIB, ok: 201 },
];
