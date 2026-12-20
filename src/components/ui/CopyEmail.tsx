"use client";

import { useEffect, useState } from "react";
import { Button } from "./Button";

// Copies the email address. The confirmation is read out by screen readers (aria-live).
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <>
      <Button onClick={copy} className="flex-1 sm:flex-none">{state === "copied" ? "Copied" : "Copy email address"}</Button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? "Email address copied." : state === "failed" ? "Couldn't copy. Select the address above instead." : ""}
      </span>
    </>
  );
}
