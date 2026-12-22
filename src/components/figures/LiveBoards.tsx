"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

// FlowBoard, playable: two people looking at the same board. Move a card on one and it
// moves on the other a moment later. It's a small model that runs in the browser, not the
// real app, and the caption says so.
//
// Each screen keeps its OWN copy of the board, like two real browsers would:
//   1. You click a card. Your copy changes straight away, so it feels instant.
//   2. After DELAY ms (standing in for the trip through the server) the other copy changes.

const columns = ["To do", "Doing", "Done"] as const;
const people = ["You", "Teammate"] as const;
const DELAY = 350;

// `moved` goes up by one with every move, on any card. It does two jobs:
// - order: the card that moved last sits at the bottom of its column
// - conflicts: if both people move the same card at once, the newer move wins on both screens
type Card = { id: string; title: string; col: number; moved: number };

const start: Card[] = [
  { id: "a", title: "Login page", col: 0, moved: 1 },
  { id: "b", title: "Write tests", col: 0, moved: 2 },
  { id: "c", title: "Fix navbar", col: 1, moved: 3 },
  { id: "d", title: "Set up CI", col: 2, moved: 4 },
];

const applyMove = (board: Card[], move: Card) =>
  board.map((card) => (card.id === move.id && move.moved > card.moved ? move : card));

export function LiveBoards() {
  const ref = useRef<HTMLDivElement>(null);
  const [boards, setBoards] = useState<Card[][]>([start, start]);
  const [status, setStatus] = useState("");
  const counter = useRef(start.length);
  const touched = useRef(false);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  const move = (who: number, card: Card) => {
    const next: Card = { ...card, col: (card.col + 1) % columns.length, moved: ++counter.current };
    const updateBoard = (index: number) =>
      setBoards((all) => all.map((board, i) => (i === index ? applyMove(board, next) : board)));

    updateBoard(who);
    const t = setTimeout(() => {
      timers.current.delete(t);
      updateBoard(1 - who);
      setStatus(`${people[who]} moved “${card.title}” to ${columns[next.col]}. Both boards match.`);
    }, DELAY);
    timers.current.add(t);
  };

  // The first time it's on screen, the teammate moves one card, which shows what this is
  // without any instructions. Skipped if you've already clicked, or with reduced motion.
  useEffect(() => {
    const el = ref.current;
    const pending = timers.current;
    if (!el) return;
    let hello: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        hello = setTimeout(() => {
          if (!touched.current) move(1, start[0]);
        }, 900);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(hello);
      pending.forEach(clearTimeout);
      pending.clear();
    };
    // Runs once: `move` only touches refs and state setters, which never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} className="@container">
      <div className="grid gap-6 @xl:grid-cols-2">
        {boards.map((board, who) => (
          <div key={people[who]} role="group" aria-label={who === 0 ? "Your board" : "Teammate's board"}>
            <p className="font-medium text-ink">{who === 0 ? "Your screen" : "Teammate’s screen"}</p>
            <div className="lb-board mt-3">
              {columns.map((name) => (
                <div key={name} className="lb-col">
                  <p className="text-caption text-small">{name}</p>
                </div>
              ))}
              {board.map((card) => {
                // Which place in its column? Count the cards there that moved before it.
                const row = board.filter((c) => c.col === card.col && c.moved < card.moved).length;
                const next = columns[(card.col + 1) % columns.length];
                return (
                  <button
                    key={card.id}
                    type="button"
                    className="lb-card"
                    style={{ "--col": card.col, "--row": row } as CSSProperties}
                    aria-label={`${card.title}, in ${columns[card.col]}. Move to ${next}.`}
                    onClick={() => {
                      touched.current = true;
                      move(who, card);
                    }}
                  >
                    {card.title}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 min-h-[2.9em] text-caption text-small @xl:min-h-[1.45em]">
        {status || "Click or tap any card, on either screen, to move it to the next column."}
      </p>
    </div>
  );
}
