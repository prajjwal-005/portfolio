# Design: bento portfolio (sage and plum)

A summary-first page. The top is a bento grid, so a recruiter gets the whole picture on one
screen: who you are, the FlowBoard login trace (Figure 1), availability, open source, tests and
LeetCode. Below it, every section shares one grid (heading left, content right) and the two
projects read as short case studies with figures.

## Colour tokens

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| page | #F4F5F0 | page background | |
| surface | #FFFFFF | white tiles, figure frames | |
| sage | #DCE6D2 | the intro tile, WhisperBox's check gates | |
| line | #D9DCD3 | borders (decorative) | |
| ink | #1C1F1A | headings, main text | 15:1 on page |
| body | #474C43 | paragraphs | 6.8:1 on sage |
| small | #5C6258 | captions, labels | 4.9:1 on sage, 5.7:1 on page, 6.3:1 on white |
| plum | #7A2E5A | the one accent: Email me, the availability tile, allowed cells in Figure 4 | white text on it 8.9:1 |
| trace / trace-text / trace-dim / trace-plum | #2A2E27 / #EDEFE9 / #B9C0B2 / #D9A7C3 | Figure 1 panel only | 7.4:1 or more |

Only sage, white and one plum tile at the top. No pastels, no shadows, no gradients.

## Type

- Funnel Display (variable): your name and the headings.
- Funnel Sans: everything you read.
- IBM Plex Mono: only real code: the HTTP request, status codes, HTTP methods.

The name always sits on two big lines and fills the intro tile, at any screen size
(sized with container query units, `100cqi / 3.75`).

## Phones (designed for 320 to 430 px first)

- Intro tile first, then the quick facts in three rows (availability, then open source and FlowBoard side by side, then LeetCode), then the login trace
  (it's long on a phone). Hyphenated words in the tiles never break at the hyphen.
- "Email me" and "View my resume" share a row; "See my projects" is full width below.
- The menu fits one line from 320 px: Projects, Open source, Experience, Contact.
- Figure 4 switches from a table to a list grouped by who's allowed, so nothing scrolls sideways.
- Tap targets are at least 44 px tall, text is never under 13 px, and the browser bar takes the page colour.

## Motion

- Figure 1 prints once when it scrolls into view, and Replay runs it again.
- The mascot (`src/components/mascot/Mascot.tsx`): one plum block with two eyes, standing on the
  intro tile's bottom edge, and a smaller one on the line above the footer in Contact. Its pupils
  follow the mouse (on phones it glances around and looks down while you scroll). Hovering or
  tabbing to a link makes it lean towards it with big eyes; the Email me buttons
  (`data-mascot="happy"`) make it grin and hop. It blinks every 3 to 6 seconds. The Contact one
  waves once when it comes into view.
- Two tile drawings (`src/components/figures/TileDemos.tsx`): the open source tile draws a branch
  merging back in, and the FlowBoard tile moves a card To do, Doing, Done. Each plays once when
  the tile scrolls into view and again on hover.
- Two playable figures in Projects, both labelled as models. FlowBoard (`LiveBoards.tsx`): two
  boards, and a card moved on one glides across on the other; the teammate moves one card the
  first time it's on screen. WhisperBox (`Checks.tsx`, Figure 5): pick a message and it goes
  through the checks until one stops it or it reaches the inbox. With reduced motion, both jump
  straight to the result.
- Easter eggs, each with a breadcrumb so people can find them:
  - Hover the mascot (mouse) and it says "Poke me!" once. Each tap gets a new line ("Hi!",
    "Hehe", "Stop it...", "I'm getting dizzy") and the 5th fast tap makes it dizzy.
  - Type "hire" (keyboard) or press and hold the mascot (phones): every mascot on screen dances
    and says "Let's talk!". If none is on screen, a small one pops up from the bottom-left corner
    of the screen, dances, and ducks back down, so it works anywhere on the page.
  - The footer has one hint line per device: "type hire" with a mouse, "poke or press and hold"
    on touch screens (picked with the `hover` media query). Hidden with reduced motion.
  - DevTools shows a short hello.
- Phones: the eyes look where your finger taps (and it leans that way), glance around, and look
  down while you scroll. Speech bubbles keep full-size text even though the mascot is drawn at 60%.
- How it stays cheap: no animation library. Moods are data attributes styled in CSS; the pupils
  and lean are CSS variables written by one requestAnimationFrame loop that only runs while the
  mascot is on screen. React never re-renders for motion.
- With reduced motion, Figure 1 and the tile drawings show finished and the mascot is a still
  drawing. Everything added is decoration (aria-hidden); the text says it all without it.

## Not used (on purpose)

Status dots, pill tags, gradient text, glassmorphism or blurred headers, fade-up sections,
identical cards with soft shadows, big-number stat rows, decorative numbering (only figures and
WhisperBox's four checks are numbered, because they are real sequences), all-caps labels,
middle-dot meta lines, arrows on buttons, a single coloured word in a headline.
