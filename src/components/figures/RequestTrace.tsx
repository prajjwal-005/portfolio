"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { loginTrace } from "@/data/profile";

// Figure 1: one login request through FlowBoard, printed once.
// The printing itself is pure CSS (see "Figure 1" in globals.css). The CSS starts paused;
// an IntersectionObserver lets it run the first time the panel is on screen, so visitors
// who scroll down to it still see it print. Without JavaScript, the <noscript> style in
// layout.tsx lets it run straight away. Replay remounts the panel, which restarts the CSS.
export function RequestTrace() {
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { request, steps, response } = loginTrace;

  useEffect(() => {
    const el = ref.current;
    if (!el || playing) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [playing]);

  return (
    <div ref={ref} className="trace" data-play={playing ? "running" : "paused"}>
      <div key={run} className="trace-panel rounded-frame bg-trace px-5 py-6 text-trace-text sm:px-8 sm:py-8">
        <p className="font-mono text-[1.25rem] leading-tight sm:text-[1.625rem]">
          <span className="sr-only">Request: </span>
          <span className="trace-type inline-block">{request}</span>
        </p>

        <div className="relative mt-7 pl-6 sm:pl-8">
          <span aria-hidden="true" className="trace-rule absolute inset-y-0 left-0 w-[2px] bg-trace-plum" />
          <ol className="space-y-5">
            {steps.map((step, i) => (
              <li key={step.label} className="trace-step relative" style={{ "--i": i } as CSSProperties}>
                <span
                  aria-hidden="true"
                  className="absolute top-[0.55rem] h-2 w-2 bg-trace-plum left-[calc(-1.5rem-3px)] sm:left-[calc(-2rem-3px)]"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="font-medium">
                    {step.source ? (
                      <a href={step.source} className="underline decoration-trace-dim underline-offset-[0.22em] hover:decoration-trace-plum">
                        {step.label}
                        <span className="sr-only"> (see the code)</span>
                      </a>
                    ) : (
                      step.label
                    )}
                  </span>
                  <span className="text-trace-dim">{step.outcome}</span>
                </div>
                <p className="mt-0.5 text-trace-dim">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        <p
          className="trace-step mt-7 font-mono text-[1.25rem] leading-tight text-trace-plum sm:text-[1.625rem]"
          style={{ "--i": steps.length } as CSSProperties}
        >
          <span className="sr-only">Response: </span>
          {response}
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          setPlaying(true);
          setRun((n) => n + 1);
        }}
        className="mt-3 inline-flex min-h-11 cursor-pointer items-center text-ink underline decoration-small underline-offset-[0.22em] hover:text-plum hover:decoration-plum"
      >
        Replay the request
      </button>
    </div>
  );
}
