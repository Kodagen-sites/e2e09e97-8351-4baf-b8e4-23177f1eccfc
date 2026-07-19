import * as React from "react";
import { cn } from "@/lib/cn";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "outline" | "secondary" | "destructive";
}) {
  const variants: Record<string, string> = {
    default: "bg-neutral-900 text-white",
    outline: "border border-neutral-300 text-neutral-700",
    secondary: "bg-neutral-100 text-neutral-800",
    destructive: "bg-red-600 text-white",
  };
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
