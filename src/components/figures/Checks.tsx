"use client";

import { useEffect, useRef, useState } from "react";
import { whisperChecks, whisperSamples } from "@/data/projects";

// WhisperBox's checks, drawn as gates a message passes through in order. Pick a message and
// it goes through one gate at a time until it reaches the inbox or a gate stops it.
// It's a model: which gate stops which sample is written down in data/projects.ts,
// nothing is really sent or moderated here.
// Gates are numbered because they run in this order. A row when wide, a column when narrow.

const STEP = 550; // ms per gate

export function Checks() {
  const [picked, setPicked] = useState<number | null>(null);
  const [reached, setReached] = useState(0); // how many gates have given their answer
  const [inbox, setInbox] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const sample = picked === null ? null : whisperSamples[picked];
  // The gate that gives the final answer: the one that stops it, or the last one.
  const lastGate = sample ? (sample.stoppedAt ?? whisperChecks.length - 1) : 0;
  const finished = sample !== null && reached > lastGate;
  const delivered = finished && sample.stoppedAt === null;

  const send = (index: number) => {
    clearTimeout(timer.current); // picking another message cancels the one on its way
    const { text, stoppedAt } = whisperSamples[index];
    const gates = (stoppedAt ?? whisperChecks.length - 1) + 1;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPicked(index);

    const goTo = (n: number) => {
      setReached(n);
      if (n < gates) timer.current = setTimeout(() => goTo(n + 1), STEP);
      else if (stoppedAt === null) setInbox((all) => [text, ...all].slice(0, 3));
    };
    goTo(instant ? gates : 0);
  };

  return (
    <div className="@container">
      <p id="whisper-pick" className="font-medium text-ink">
        Send a message
      </p>
      <div role="group" aria-labelledby="whisper-pick" className="mb-6 mt-3 flex flex-wrap gap-2">
        {whisperSamples.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={picked === i}
            onClick={() => send(i)}
            className="wb-pick min-h-11 cursor-pointer px-4 py-2 text-caption font-medium"
          >
            {s.label}
          </button>
        ))}
      </div>

      <ol className="grid gap-2 @2xl:grid-cols-[7rem_repeat(4,minmax(0,1fr))_7rem] @2xl:items-stretch">
        <li className="flex items-center rounded-frame border border-small px-3 py-2 text-caption text-ink">
          {sample ? sample.text : "New message"}
        </li>
        {whisperChecks.map((check, i) => {
          const answered = sample !== null && i < reached && i <= lastGate;
          const stopped = answered && sample.stoppedAt === i;
          return (
            <li
              key={check.label}
              data-state={stopped ? "stopped" : answered ? "passed" : "waiting"}
              className="gate flex gap-3 px-3 py-3 @2xl:flex-col @2xl:gap-1"
            >
              <span className="serif text-[1.5rem] leading-none">{i + 1}</span>
              <span className="flex-1">
                <span className="block font-medium text-ink">{check.label}</span>
                <span className="block text-caption">{check.detail}</span>
              </span>
              <span className="min-h-[1.45em] min-w-14 text-right text-caption font-medium text-ink @2xl:text-left">
                {stopped ? "Stopped" : answered ? "Passed" : ""}
              </span>
            </li>
          );
        })}
        <li
          data-state={delivered ? "delivered" : "waiting"}
          className="wb-inbox flex items-center rounded-frame bg-plum px-3 py-2 text-caption font-medium text-surface"
        >
          Private inbox
        </li>
      </ol>

      <p aria-live="polite" className="mt-4 min-h-[2.9em] text-caption text-ink">
        {finished ? sample.result : sample ? "Checking…" : "Pick a message to see which check it gets to."}
      </p>

      <div className="mt-3 border-t border-line pt-4">
        <p className="font-medium text-ink">What you’d see in your inbox</p>
        <ul className="mt-2 min-h-[4.35em] text-caption">
          {inbox.length === 0 ? <li className="text-small">Nothing yet.</li> : null}
          {inbox.map((text, i) => (
            <li key={`${inbox.length}-${i}`}>
              “{text}” <span className="text-small">from someone anonymous</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
