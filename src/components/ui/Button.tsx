import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";

const base =
  "btn inline-flex min-h-11 items-center justify-center rounded-frame px-5 py-2 font-medium transition-colors duration-150";
const variants: Record<Variant, string> = {
  primary: "bg-plum text-surface hover:bg-plum-deep",
  secondary: "border border-ink text-ink hover:border-plum hover:text-plum",
};

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return <a className={cn(base, variants[variant], className)} {...props} />;
}

export function Button({
  variant = "secondary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" className={cn(base, variants[variant], "cursor-pointer", className)} {...props} />;
}
