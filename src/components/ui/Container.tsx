import type { ReactNode } from "react";

export function Container({
  children,
  maxWidth = "max-w-3xl",
  className = "",
}: {
  children: ReactNode;
  maxWidth?: string;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full px-6 ${maxWidth} ${className}`}>
      {children}
    </div>
  );
}
