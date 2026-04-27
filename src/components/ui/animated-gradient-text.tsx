import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AnimatedGradientText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline animate-gradient bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 bg-[length:var(--bg-size,300%)_100%] bg-clip-text text-transparent",
        className
      )}
      style={{ "--bg-size": "300%" } as React.CSSProperties}
    >
      {children}
    </span>
  );
}
