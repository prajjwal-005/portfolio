import type { Project } from "@/types";

// Every sentence here is from the resume. Figures are numbered in page order, from 2
// (Figure 1 is the login trace at the top).
export const projects: Project[] = [
  {
    slug: "flowboard",
    name: "FlowBoard",
    summary: "A real-time collaborative Kanban board. When one person moves a card, everyone on the board sees it move.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Socket.IO", "Docker"],
    hosting: "Live on Render",
    demo: {
      kind: "boards",
      caption: "A small model of FlowBoard's live updates, running in your browser. The real app does this with Socket.IO.",
    },
    chapters: [
      {
        heading: "What I built",
        text: [
          "An 11-model PostgreSQL schema with Prisma, REST APIs for boards, tasks and teams, and a Socket.IO layer for live updates, presence and notifications.",
        ],
        figure: { kind: "architecture", caption: "How FlowBoard's parts connect." },
      },
      {
        heading: "Keeping sessions safe",
        text: [
          "Custom JWT auth: 1-hour access tokens and rotating refresh tokens, stored SHA-256 hashed with a 7-day absolute cap. Replay detection revokes compromised sessions, and RBAC checks 4 role tiers on every request. Login is guarded by an atomic Redis Lua sliding-window limiter, 5 requests per 60 seconds per IP.",
          "I also fixed a race where parallel token refreshes logged people out, using an atomic database claim and a 10-second grace window.",
        ],
        figure: { kind: "race", caption: "The race behind the false logouts, and the fix." },
      },
      {
        heading: "Proving it works",
        text: [
          "400+ Vitest and Supertest tests across 20 files, including a 76-case role-by-endpoint RBAC matrix and token-rotation race tests. It runs in Docker, and GitHub Actions runs the tests on every pull request.",
        ],
        figure: { kind: "matrix", caption: "The RBAC test matrix from the test suite: who each endpoint lets in, and who gets 403." },
      },
    ],
    links: {
      live: "https://flowboard-xe7g.onrender.com",
      code: "https://github.com/prajjwal-005/FlowBoard",
    },
  },
  {
    slug: "whisperbox",
    name: "WhisperBox",
    summary:
      "Anonymous messaging. You share a public link, anyone can send you a message, and you read them in a private inbox.",
    stack: ["Next.js", "TypeScript", "MongoDB", "NextAuth.js", "OpenAI API"],
    hosting: "Deployed on Vercel",
    chapters: [
      {
        heading: "What I built",
        text: ["Public profile links, a private inbox and email verification, with NextAuth.js for accounts and MongoDB for data."],
      },
      {
        heading: "Stopping abuse",
        text: [
          "Every message passes a layered pipeline before it reaches an inbox, and repeat offenders get stricter limits.",
        ],
        figure: { kind: "checks", caption: "A model of the four main checks, in the order the code runs them. Nothing is really sent." },
      },
    ],
    // ▼ WHISPERBOX: this domain is expiring. Swap in its Vercel URL before it does.
    links: {
      live: "https://www.whisper-box.xyz",
      code: "https://github.com/prajjwal-005/whisper-box-project",
    },
  },
];

// WhisperBox's main checks, in the order src/app/api/send-message/route.ts runs them.
export const whisperChecks = [
  { label: "Rate limit", detail: "5 per IP, with a MongoDB TTL index" },
  { label: "Validate", detail: "Zod, 10 to 300 characters" },
  { label: "Strikes", detail: "3 strikes and the IP is rejected" },
  { label: "Moderate", detail: "OpenAI moderation" },
];

// Sample messages for the playable version of those checks. stoppedAt is the position of the
// check that stops it (0 = Rate limit), or null if it reaches the inbox.
export const whisperSamples: { label: string; text: string; stoppedAt: number | null; result: string }[] = [
  { label: "A kind one", text: "Loved your talk!", stoppedAt: null, result: "Passed all four checks, so it's in the inbox." },
  { label: "Too many, too fast", text: "Hello again, again", stoppedAt: 0, result: "Stopped at check 1: this IP has used up its 5 messages for now." },
  { label: "Too short", text: "hi", stoppedAt: 1, result: "Stopped at check 2: a message needs at least 10 characters." },
  { label: "From a repeat offender", text: "Let me back in", stoppedAt: 2, result: "Stopped at check 3: this IP already has 3 strikes, so nothing it sends gets through." },
  { label: "A threat", text: "(a threat)", stoppedAt: 3, result: "Stopped at check 4: moderation blocked it, and the sender's IP gets a strike." },
];
