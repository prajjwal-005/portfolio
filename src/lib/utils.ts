// Joins class names, skipping empty ones.
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

// ["a", "b", "c"] -> "a, b and c"
export function listToSentence(items: string[]) {
  return new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" }).format(items);
}
