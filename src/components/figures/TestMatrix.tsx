import { rbacEndpoints, roles } from "@/data/rbac";

// For the phone version: endpoints grouped by who's allowed, widest access first.
const groups = Object.values(
  rbacEndpoints.reduce<Record<string, { key: string; label: string; endpoints: typeof rbacEndpoints }>>((acc, ep) => {
    const key = ep.allowed.join(",");
    const names = ep.allowed;
    const label =
      names.length === 1 ? `${names[0]} only` : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
    (acc[key] ??= { key, label, endpoints: [] }).endpoints.push(ep);
    return acc;
  }, {}),
).sort((a, b) => b.key.split(",").length - a.key.split(",").length);

// Figure 4: FlowBoard's RBAC test matrix, one cell per test case. Allowed cells show the
// success status the test expects; refused cells show 403.
// Wide figure: a real table, read row by row by screen readers.
// Narrow figure (phones): the same facts grouped by who's allowed, so the rules read at a
// glance and nothing has to scroll sideways. The switch is a container query, not a viewport one.
export function TestMatrix() {
  return (
    <div className="@container">
      <div className="hidden @lg:block">
        <table className="w-full border-separate border-spacing-[3px] text-caption">
          <caption className="sr-only">
            Which roles each FlowBoard endpoint allows. Allowed cells show the success status; refused cells show 403.
          </caption>
          <thead>
            <tr>
              <th scope="col" className="pb-1 text-left font-normal text-small">
                Endpoint
              </th>
              {roles.map((r) => (
                <th key={r} scope="col" className="pb-1 text-center font-medium text-ink">
                  {r}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rbacEndpoints.map((ep) => (
              <tr key={ep.method + ep.target}>
                <th scope="row" className="py-1 pr-3 text-left font-normal">
                  <span className="font-mono text-ink">{ep.method}</span> {ep.target}
                </th>
                {roles.map((r) => {
                  const ok = ep.allowed.includes(r);
                  return (
                    <td
                      key={r}
                      className={
                        ok
                          ? "rounded-[3px] bg-plum py-1 text-center font-mono text-surface"
                          : "rounded-[3px] border border-line py-1 text-center font-mono text-small"
                      }
                    >
                      <span className="sr-only">{ok ? "allowed, " : "refused, "}</span>
                      {ok ? ep.ok : 403}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="@lg:hidden">
        {groups.map((g) => (
          <div key={g.key} className="border-t border-line py-3 first:border-t-0 first:pt-0">
            <p className="text-caption">
              <span className="font-medium text-plum">{g.label}</span>
              <span className="text-small"> can do these. Everyone else gets 403.</span>
            </p>
            <ul className="mt-1.5 text-caption text-ink">
              {g.endpoints.map((ep) => (
                <li key={ep.method + ep.target} className="py-0.5">
                  <span className="font-mono">{ep.method}</span> {ep.target}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-3 text-caption text-small">
        Plus 1 more case: every endpoint returns <span className="font-mono">401</span> without a login cookie.
      </p>
    </div>
  );
}
