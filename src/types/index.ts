// Shapes of the data the page shows.

export type NavLink = { label: string; href: string };

export type TraceStep = {
  label: string;
  detail: string;
  outcome: string;
  // Optional: a link to the line in FlowBoard's code where this step happens.
  // Leave it empty and no link is shown.
  source?: string;
};

export type FigureKind = "architecture" | "race" | "matrix" | "checks";

// One part of a project's case study: a short heading, a few sentences, and optionally a figure.
export type Chapter = {
  heading: string;
  text: string[];
  figure?: { kind: FigureKind; caption: string };
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  hosting: string;
  // Optional: something to play with, shown right under the project's header.
  demo?: { kind: "boards"; caption: string };
  chapters: Chapter[];
  links: { live?: string; code?: string };
};
