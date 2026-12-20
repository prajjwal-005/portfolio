import type { NavLink, TraceStep } from "@/types";

// Rule for everything in src/data: only what is true and on the resume. No invented numbers.

export const profile = {
  role: "Backend-focused full-stack developer",
  headline: "I build backends that are secure, tested and real-time.",
  about:
    "Final-year B.E. Electronics and Communication Engineering student at BIT Mesra, graduating 2027, and an open source contributor.",
  proof: "My main project, FlowBoard, is covered by 400+ tests, including a 76-case RBAC matrix.",
  looking: "Available for a 6-month full-time internship from January to June 2027, and for new-grad SDE roles.",
};

export const navLinks: NavLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "Open source", href: "#open-source" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

// Figure 1: one login request through FlowBoard's backend. Every step is on the resume.
export const loginTrace = {
  request: "POST /auth/login",
  steps: [
    { label: "Rate limit", detail: "Atomic Redis Lua sliding window, 5 requests per 60 seconds per IP", outcome: "passed", source: "" },
    { label: "Password check", detail: "Compared against the stored bcrypt hash", outcome: "matched", source: "" },
    { label: "Tokens", detail: "1-hour JWT access token and a rotating refresh token, stored SHA-256 hashed", outcome: "issued", source: "" },
    { label: "Cookies", detail: "Both set as httpOnly cookies", outcome: "set", source: "" },
  ] satisfies TraceStep[],
  response: "200 OK",
};
