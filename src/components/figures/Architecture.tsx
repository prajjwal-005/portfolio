// Figure 2: FlowBoard's parts and how they connect. Plain HTML boxes and lines,
// so it reflows on a phone instead of shrinking like an image would.

function Box({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-frame border border-small/60 bg-page px-4 py-3 text-center">
      <p className="font-medium text-ink">{title}</p>
      <p className="text-caption text-small">{detail}</p>
    </div>
  );
}

export function Architecture() {
  return (
    <div className="mx-auto max-w-md">
      <div className="mx-auto max-w-56">
        <Box title="Browser" detail="The Kanban board" />
      </div>

      <div className="relative h-12">
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-small" />
        <span className="absolute left-1/2 top-1/2 -translate-y-1/2 whitespace-nowrap pl-3 text-caption text-small">HTTP and WebSocket</span>
      </div>

      <Box title="Node.js server" detail="REST API, Socket.IO, JWT auth and RBAC" />

      <div aria-hidden="true" className="relative h-10">
        <span className="absolute left-1/2 top-0 h-1/2 w-px bg-small" />
        <span className="absolute left-1/4 right-1/4 top-1/2 h-px bg-small" />
        <span className="absolute left-1/4 top-1/2 h-1/2 w-px bg-small" />
        <span className="absolute right-1/4 top-1/2 h-1/2 w-px bg-small" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Box title="PostgreSQL" detail="11 models, through Prisma" />
        <Box title="Redis" detail="Lua rate limiter" />
      </div>
    </div>
  );
}
