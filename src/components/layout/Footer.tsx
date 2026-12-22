export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-6 text-caption text-small sm:px-10">
        <p>
          Updated December 2026.
          {/* Hints for the mascot's tricks. CSS shows the one that fits the device. */}
          <span className="mascot-hint mascot-hint-mouse"> Psst: type &ldquo;hire&rdquo; anywhere on this page.</span>
          <span className="mascot-hint mascot-hint-touch"> Psst: poke the little plum guy, or press and hold him.</span>
        </p>
        <a href="#top" className="flex min-h-11 items-center text-ink underline underline-offset-[0.22em] hover:text-plum">
          Back to the top
        </a>
      </div>
    </footer>
  );
}
