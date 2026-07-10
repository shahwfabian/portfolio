import type { AnchorHTMLAttributes } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "secondary", className = "", ...props }: ButtonProps) {
  const base = "text-sm underline underline-offset-4 decoration-1 transition-colors";
  const styles =
    variant === "primary"
      ? "text-signal decoration-signal/40 hover:decoration-signal"
      : "text-ink decoration-line hover:decoration-muted";

  return <a className={`${base} ${styles} ${className}`} {...props} />;
}
