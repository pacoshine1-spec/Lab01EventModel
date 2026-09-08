import type { ReactNode } from "react";

type BadgeProps = {
  tone: "success" | "warning" | "error";
  children: ReactNode;
};

export function Badge({ tone, children }: BadgeProps) {
  return (
    <span>
      [{tone}] {children}
    </span>
  );
}