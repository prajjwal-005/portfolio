import { whisperChecks } from "@/data/projects";

// WhisperBox's checks, drawn as gates a message passes through in order.
// Numbered because they run in this order. A row when the figure is wide, a column when narrow.
export function Checks() {
  return (
    <div className="@container">
      <ol className="grid gap-2 @2xl:grid-cols-[auto_repeat(4,minmax(0,1fr))_auto] @2xl:items-stretch">
        <li className="gate-end flex items-center rounded-frame border border-small px-3 py-2 text-caption text-ink">
          New message
        </li>
        {whisperChecks.map((check, i) => (
          <li key={check.label} className="gate flex gap-3 rounded-frame bg-page px-3 py-3 @2xl:flex-col @2xl:gap-1">
            <span className="serif text-[1.5rem] leading-none text-plum">{i + 1}</span>
            <span>
              <span className="block font-medium text-ink">{check.label}</span>
              <span className="block text-caption text-small">{check.detail}</span>
            </span>
          </li>
        ))}
        <li className="gate-end flex items-center rounded-frame bg-plum px-3 py-2 text-caption font-medium text-surface">
          Private inbox
        </li>
      </ol>
    </div>
  );
}
