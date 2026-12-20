import type { ReactNode } from "react";

// Every section shares one grid: heading in a narrow left column, content on the right.
export function Section({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 border-t border-line">
      <div className="mx-auto grid max-w-page grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 px-5 py-12 sm:px-10 sm:py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-3">
          <h2 id={`${id}-title`} className="serif text-h2">
            {title}
          </h2>
          {note ? <div className="mt-3 max-w-[30ch] text-caption text-small">{note}</div> : null}
        </div>
        <div className="min-w-0 md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
