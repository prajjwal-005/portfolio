"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Tiny "show, don't tell" drawings for the fact tiles. Decoration only (aria-hidden):
// the tile's sentence already says it.
//
// The motion is pure CSS ("Tile demos" in globals.css). It starts paused, plays once
// when the tile scrolls into view, and plays again when you hover the tile.
// Replaying = changing `run`, which remounts the <svg>, which restarts its CSS animation.
const DURATION = 2400; // ms, matches the CSS. Don't restart a demo that's still playing.

function PlayOnView({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // -Infinity, not 0: performance.now() counts from page load, so 0 would block the
    // first play for 2.4 seconds after the page opens.
    let startedAt = -Infinity;
    const play = () => {
      const now = performance.now();
      if (now - startedAt < DURATION) return;
      startedAt = now;
      setPlaying(true);
      setRun((n) => n + 1);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    // Hovering anywhere on the tile replays it.
    const tile = el.closest(".tile");
    tile?.addEventListener("pointerenter", play);
    return () => {
      io.disconnect();
      tile?.removeEventListener("pointerenter", play);
    };
  }, []);

  return (
    <span ref={ref} aria-hidden="true" className="demo" data-play={playing ? "on" : "off"}>
      <span key={run} className="contents">
        {children}
      </span>
    </span>
  );
}

// FlowBoard: a card moves across a three-column board, To do -> Doing -> Done.
export function MiniKanban() {
  return (
    <PlayOnView>
      <svg viewBox="0 0 78 30" width="78" height="30" fill="none">
        {[0, 27, 54].map((x) => (
          <rect key={x} x={x + 0.5} y={0.5} width={23} height={29} rx={4} className="demo-col" />
        ))}
        <rect x={4} y={16} width={15} height={7} rx={2} className="demo-card-still" />
        <rect x={58} y={16} width={15} height={7} rx={2} className="demo-card-still" />
        <rect x={4} y={5} width={15} height={7} rx={2} className="demo-card" />
      </svg>
    </PlayOnView>
  );
}

// Open source: a branch draws itself and merges back into the main line.
export function MiniMerge() {
  return (
    <PlayOnView>
      <svg viewBox="0 0 78 30" width="78" height="30" fill="none">
        <path d="M2 22 H76" className="demo-main" />
        <circle cx={10} cy={22} r={3} className="demo-dot" />
        {/* pathLength="1" lets the CSS treat the curve as length 1, so "draw it" is just dashoffset 1 -> 0 */}
        <path d="M10 22 C17 22 17 7 26 7 H48 C57 7 57 22 66 22" pathLength={1} className="demo-branch" />
        <circle cx={30} cy={7} r={2.5} className="demo-commit demo-commit-1" />
        <circle cx={44} cy={7} r={2.5} className="demo-commit demo-commit-2" />
        <circle cx={66} cy={22} r={4} className="demo-merge" />
      </svg>
    </PlayOnView>
  );
}
