// FlowBoard's token-refresh race, before and after the fix, as two short sequences.
// Wording stays inside what the resume says: parallel refreshes caused false logouts,
// fixed with an atomic database claim and a 10-second grace window.

const lanes = [
  {
    title: "Before the fix",
    steps: [
      "Request A and request B both send the same refresh token.",
      "A rotates the token first.",
      "B arrives with the old token, which looks like a replay.",
    ],
    result: "Session revoked, so you're logged out",
    good: false,
  },
  {
    title: "After the fix",
    steps: [
      "Request A and request B both send the same refresh token.",
      "A claims the token atomically in the database.",
      "B arrives within the 10-second grace window, so it isn't treated as a replay.",
    ],
    result: "You stay logged in",
    good: true,
  },
];

export function RaceFix() {
  return (
    <div className="@container">
      <div className="grid gap-6 @xl:grid-cols-2 @xl:gap-8">
        {lanes.map((lane) => (
          <div key={lane.title}>
            <p className="font-medium text-ink">{lane.title}</p>
            <ol className="mt-3 border-l-2 border-line pl-4">
              {lane.steps.map((step) => (
                <li key={step} className="relative pb-3 text-caption">
                  <span aria-hidden="true" className="absolute -left-[1.3rem] top-[0.45rem] h-2 w-2 bg-small" />
                  {step}
                </li>
              ))}
            </ol>
            <p
              className={
                lane.good
                  ? "race-result mt-1 rounded-frame bg-plum px-3 py-2 font-medium text-surface"
                  : "race-result mt-1 rounded-frame border border-small px-3 py-2 font-medium text-ink line-through decoration-small"
              }
            >
              {lane.result}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
