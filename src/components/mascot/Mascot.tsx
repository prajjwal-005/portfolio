"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";

// A small plum character. Decoration only (aria-hidden): the page says everything without it.
//
// Three variants:
// - "hero": stands on the intro tile's bottom edge.
// - "wave": stands on the line above the footer in Contact, and waves once when you get there.
// - "peek": hidden below the bottom-left corner of the screen. It only pops up for the
//   "hire" trick when no other mascot is on screen, so the trick works anywhere on the page.
//
// What it does, on laptops AND phones:
// - Eyes follow the mouse. On phones they look where your finger taps, glance around,
//   and look down while you scroll down, like it's reading along.
// - Hover or Tab to a link: it leans towards it with big eyes. "Email me" (data-mascot="happy")
//   makes it grin and hop.
// - Hover it (mouse): it says "Poke me!" once. Each tap gets a new line, the 5th makes it dizzy.
// - Type "hire" (keyboard) or press and hold it (phones): it dances and says "Let's talk!".
// - The footer has a one-line hint for each kind of device (Footer.tsx).
//
// HOW IT STAYS CHEAP:
// React renders the markup once. After that, everything is plain DOM:
// - Moods and one-off moves are data attributes (data-mood, data-act, data-blink, data-say).
//   CSS in globals.css ("Mascot") decides how each one looks.
// - Pupils and lean are CSS variables (--px, --py, --lean) written by one requestAnimationFrame
//   loop per mascot, which only runs while that mascot is on screen. No setState anywhere.
// - With "reduce motion" switched on, none of this starts: it's a still drawing.

type Variant = "hero" | "wave" | "peek";
type Mood = "idle" | "curious" | "happy" | "dizzy" | "dance";
type Point = { x: number; y: number };

const MAX_PUPIL = 5; // px. Eye is 22px, pupil 10px, so 5px keeps the pupil inside the white.
const EASE = 0.2; // each frame, close 20% of the gap to the target. Fast start, soft stop.
const FULL_LOOK = 80; // px. The pupil reaches the edge once the target is this far away.
const HOLD_MS = 550; // press this long on the mascot = "hire" on phones
const HIRE_EVENT = "mascot:hire";
const TAP_LINES = ["Hi!", "Hehe", "Stop it…", "I'm getting dizzy"];

// Shared between all mascots on the page (module-level, so not React state):
let greeted = false; // DevTools hello prints once
let pokeHintShown = false; // "Poke me!" shows once per visit
const onScreen = new Set<string>(); // which non-peek mascots are visible right now

// Anyone can start the dance: the keyboard, or a long press on a phone.
function celebrate() {
  window.dispatchEvent(new Event(HIRE_EVENT));
}

export function Mascot({ variant = "hero", easterEggs = false }: { variant?: Variant; easterEggs?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leanRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLSpanElement>(null);
  const eyeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const leanEl = leanRef.current;
    const bubble = bubbleRef.current;
    if (!root || !leanEl || !bubble) return;

    if (easterEggs && !greeted) {
      greeted = true;
      console.log("%cHey, you opened DevTools 👀", "font: 600 16px system-ui; color: #7a2e5a");
      console.log(
        `This site is plain Next.js + Tailwind, no animation libraries.\nThe code is on GitHub: ${siteConfig.github}\nPsst: type "hire" anywhere on the page.`,
      );
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = `${variant}-${Math.random().toString(36).slice(2)}`;
    const eyes = eyeRefs.current.filter((e): e is HTMLSpanElement => e !== null);
    const pupils = eyes.map(() => ({ x: 0, y: 0 }));
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
      return t;
    };

    // ---------- state the loop reads (plain variables, not React state) ----------
    let visible = false;
    let pointer: Point | null = null; // last mouse position (laptops)
    let touch: (Point & { until: number }) | null = null; // last finger tap (phones), for 1.2s
    let hoverTarget: Element | null = null; // link/button under the mouse
    let focusTarget: Element | null = null; // link/button reached with Tab
    let special: { mood: Mood; until: number } | null = null; // dizzy or dance, for a while
    let scrollLook = { dir: 0, until: 0 }; // look down/up while scrolling
    let wander: Point = { x: 0, y: 0 }; // where it glances when nothing else is going on
    let lean = 0;
    let mood: Mood = "idle";

    // ---------- one-off moves: hop, squish, dance, wave, wobble ----------
    // Setting the same data-act twice wouldn't restart the CSS animation, so we clear it,
    // make the browser notice (reading offsetWidth forces that), then set it again.
    const act = (name: string, ms: number) => {
      root.dataset.act = "";
      void root.offsetWidth;
      root.dataset.act = name;
      later(() => {
        if (root.dataset.act === name) root.dataset.act = "";
      }, ms);
    };

    // ---------- speech bubble ----------
    let sayTimer: ReturnType<typeof setTimeout> | null = null;
    const say = (text: string, ms = 1300) => {
      bubble.textContent = text;
      root.dataset.say = "on";
      if (sayTimer) clearTimeout(sayTimer);
      sayTimer = later(() => {
        root.dataset.say = "";
      }, ms);
    };

    const setMood = (next: Mood) => {
      if (next === mood) return;
      if (next === "happy") act("hop", 500); // hop once when it becomes happy
      mood = next;
      root.dataset.mood = next;
    };

    const dance = () => {
      special = { mood: "dance", until: performance.now() + 2600 };
      act("dance", 2600);
      say("Let's talk!", 2600);
    };

    // ---------- listeners ----------
    const interactive = (t: EventTarget | null) => {
      const el = t instanceof Element ? t.closest("a, button") : null;
      return el && !root.contains(el) ? el : null;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") pointer = { x: e.clientX, y: e.clientY };
    };
    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hoverTarget = interactive(e.target);
    };
    const onPointerLeavePage = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !e.relatedTarget) pointer = hoverTarget = null; // mouse left the window
    };
    // Phones: look where the finger lands.
    const onAnyPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") touch = { x: e.clientX, y: e.clientY, until: performance.now() + 1200 };
    };
    const onFocusIn = (e: FocusEvent) => {
      // Only keyboard focus counts. A click also focuses, but then hover already covers it.
      const el = interactive(e.target);
      focusTarget = el && el.matches(":focus-visible") ? el : null;
    };
    const onFocusOut = () => {
      focusTarget = null;
    };
    let lastY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (Math.abs(dy) > 2) scrollLook = { dir: Math.sign(dy), until: performance.now() + 450 };
    };

    // Hovering the mascot with a mouse: "Poke me!", once per visit.
    let hoverHint: ReturnType<typeof setTimeout> | null = null;
    const onMascotEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || pokeHintShown) return;
      hoverHint = later(() => {
        pokeHintShown = true;
        say("Poke me!");
      }, 500);
    };
    const onMascotLeave = () => {
      if (hoverHint) clearTimeout(hoverHint);
    };

    // Pressing the mascot. Short press = a tap, long press = dance (the phone version of "hire").
    // We decide on release, so a long press doesn't also count as a tap.
    let pressStart = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    let taps: number[] = [];
    const onPress = () => {
      pressStart = performance.now();
      holdTimer = later(() => {
        holdTimer = null;
        pressStart = 0;
        celebrate();
      }, HOLD_MS);
    };
    const onRelease = () => {
      if (!holdTimer) return; // the long press already fired, or it was cancelled
      clearTimeout(holdTimer);
      holdTimer = null;
      if (!pressStart) return;
      const now = performance.now();
      taps = [...taps.filter((t) => now - t < 2000), now];
      if (taps.length >= 5) {
        taps = [];
        special = { mood: "dizzy", until: now + 2200 };
        act("wobble", 2200);
        say("Whoa…", 2000);
      } else {
        act("squish", 350);
        say(TAP_LINES[taps.length - 1]);
      }
    };
    const onCancel = () => {
      if (holdTimer) clearTimeout(holdTimer);
      holdTimer = null;
      pressStart = 0;
    };

    // "hire" from the keyboard or a long press. Every mascot on screen dances.
    // If none is on screen, the "peek" one pops up from the corner instead.
    const onHire = () => {
      if (variant === "peek") {
        if (onScreen.size > 0) return;
        root.dataset.show = "on";
        later(dance, 250);
        later(() => {
          root.dataset.show = "";
        }, 3000);
      } else if (visible) {
        dance();
      }
    };

    // Typing "hire" anywhere (outside text fields). One keyboard listener for the page.
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.metaKey || e.ctrlKey || e.altKey || t?.closest("input, textarea, [contenteditable]")) return;
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-4);
      if (typed === "hire") celebrate();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onAnyPointerDown, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerLeavePage, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(HIRE_EVENT, onHire);
    root.addEventListener("pointerenter", onMascotEnter);
    root.addEventListener("pointerleave", onMascotLeave);
    root.addEventListener("pointerdown", onPress);
    root.addEventListener("pointerup", onRelease);
    root.addEventListener("pointercancel", onCancel);
    root.addEventListener("pointerleave", onCancel);
    // A long press on a phone normally opens a menu; we use it for the dance instead.
    const noMenu = (e: Event) => e.preventDefault();
    root.addEventListener("contextmenu", noMenu);
    if (easterEggs) window.addEventListener("keydown", onKey);

    // ---------- blinking: every 3 to 6 seconds, eyes shut for 130ms ----------
    const blink = () => {
      later(() => {
        root.dataset.blink = "on";
        later(() => {
          root.dataset.blink = "";
          blink();
        }, 130);
      }, 3000 + Math.random() * 3000);
    };
    blink();

    // ---------- glancing around when nothing else is going on ----------
    const glances: Point[] = [
      { x: 0, y: 0 },
      { x: -1, y: -0.3 },
      { x: 1, y: -0.2 },
      { x: 0.3, y: 1 },
      { x: -0.8, y: 0.5 },
    ];
    const glance = () => {
      wander = glances[Math.floor(Math.random() * glances.length)];
      later(glance, 2200 + Math.random() * 2500);
    };
    glance();

    // ---------- the animation loop ----------
    const centre = (el: Element): Point => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    };

    let frame = 0;
    const tick = () => {
      const now = performance.now();
      if (special && now > special.until) special = null;
      if (touch && now > touch.until) touch = null;
      const target = hoverTarget ?? focusTarget;

      // 1. Mood: a special mood wins; else big eyes for links, a grin for "happy" ones.
      setMood(special ? special.mood : target ? (target.closest('[data-mascot="happy"]') ? "happy" : "curious") : "idle");

      // 2. Where to look: a point on screen, or a fixed direction.
      // Order: dizzy > hovered/focused link > finger tap > mouse > scrolling > glancing.
      let point: Point | null = null;
      let dir: Point | null = null;
      if (special?.mood === "dizzy") dir = { x: 1, y: 0 }; // CSS spins the pupils around
      else if (target) point = centre(target);
      else if (touch) point = touch;
      else if (pointer) point = pointer;
      else if (now < scrollLook.until) dir = { x: 0, y: scrollLook.dir };
      else dir = wander;

      // READ every eye's position first, THEN write. Mixing reads and writes in one loop
      // makes the browser recalculate layout again and again ("layout thrashing").
      const eyeCentres = eyes.map(centre);

      eyes.forEach((eye, i) => {
        let tx = 0;
        let ty = 0;
        if (point) {
          const dx = point.x - eyeCentres[i].x;
          const dy = point.y - eyeCentres[i].y;
          // atan2 = "which direction is the target from this eye?", as an angle.
          // cos/sin turn the angle back into x/y; then we move `dist` px that way.
          // Close targets move the pupil less, so it doesn't snap to the edge.
          const angle = Math.atan2(dy, dx);
          const dist = Math.min(MAX_PUPIL, (Math.hypot(dx, dy) / FULL_LOOK) * MAX_PUPIL);
          tx = Math.cos(angle) * dist;
          ty = Math.sin(angle) * dist;
        } else if (dir) {
          const len = Math.hypot(dir.x, dir.y) || 1;
          tx = (dir.x / len) * MAX_PUPIL;
          ty = (dir.y / len) * MAX_PUPIL;
        }
        // Glide instead of jump ("lerp": move a fraction of the remaining gap each frame).
        const p = pupils[i];
        p.x += (tx - p.x) * EASE;
        p.y += (ty - p.y) * EASE;
        eye.style.setProperty("--px", `${p.x.toFixed(2)}px`);
        eye.style.setProperty("--py", `${p.y.toFixed(2)}px`);
      });

      // 3. Lean towards a link or a finger tap (up to 7deg), or a little towards the mouse (3deg).
      let leanTarget = 0;
      const me = centre(leanEl);
      const leanTo = target ? centre(target) : touch;
      if (leanTo) leanTarget = Math.max(-1, Math.min(1, (leanTo.x - me.x) / 300)) * 7;
      else if (pointer) leanTarget = Math.max(-1, Math.min(1, (pointer.x - me.x) / 600)) * 3;
      lean += (leanTarget - lean) * 0.12;
      leanEl.style.setProperty("--lean", `${lean.toFixed(2)}deg`);

      frame = requestAnimationFrame(tick);
    };

    // Only animate while it's on screen, and keep the shared "who's visible" list up to date.
    let waved = false;
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      visible = entry.isIntersecting;
      if (variant !== "peek") {
        if (visible) onScreen.add(id);
        else onScreen.delete(id);
      }
      if (!visible) return;
      frame = requestAnimationFrame(tick);
      if (variant === "wave" && !waved) {
        waved = true;
        later(() => act("wave", 1800), 300);
      }
    });
    io.observe(root);

    return () => {
      io.disconnect();
      onScreen.delete(id);
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onAnyPointerDown);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerLeavePage);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(HIRE_EVENT, onHire);
      root.removeEventListener("pointerenter", onMascotEnter);
      root.removeEventListener("pointerleave", onMascotLeave);
      root.removeEventListener("pointerdown", onPress);
      root.removeEventListener("pointerup", onRelease);
      root.removeEventListener("pointercancel", onCancel);
      root.removeEventListener("pointerleave", onCancel);
      root.removeEventListener("contextmenu", noMenu);
      window.removeEventListener("keydown", onKey);
    };
  }, [variant, easterEggs]);

  // Layers, outside in. Each one owns ONE kind of movement so they never fight:
  //   root  -> position (and the speech bubble)
  //   lean  -> leaning towards things (--lean, from the loop)
  //   act   -> one-off moves: hop, squish, dance, wobble
  //   body  -> the plum shape, eyes, mouth, arm
  return (
    <div ref={rootRef} aria-hidden="true" className={`mascot mascot-${variant}`} data-mood="idle">
      <span ref={bubbleRef} className="mascot-bubble" />
      <div ref={leanRef} className="mascot-lean">
        <div className="mascot-act">
          <div className="mascot-body">
            {[0, 1].map((i) => (
              <span
                key={i}
                ref={(el) => {
                  eyeRefs.current[i] = el;
                }}
                className="mascot-eye"
              >
                <span className="mascot-spin">
                  <span className="mascot-pupil" />
                </span>
              </span>
            ))}
            <svg className="mascot-mouth" viewBox="0 0 18 10" fill="none">
              <path className="mascot-smile" d="M3 3 Q9 9 15 3" />
              <path className="mascot-grin" d="M2 2 Q9 13 16 2 Z" />
            </svg>
            {variant === "wave" ? <span className="mascot-arm" /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
