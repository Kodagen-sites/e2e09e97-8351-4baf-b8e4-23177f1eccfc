"use client";
import * as React from "react";
import { cn } from "@/lib/cn";

type Ctx = { open: boolean; setOpen: (v: boolean) => void };
const DropdownCtx = React.createContext<Ctx | null>(null);

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <DropdownCtx.Provider value={{ open, setOpen }}>
      <div className="relative inline-block">{children}</div>
    </DropdownCtx.Provider>
  );
}

export function DropdownMenuTrigger({
  children,
  asChild: _asChild,
}: {
  children: React.ReactNode;
  asChild?: boolean;
}) {
  const ctx = React.useContext(DropdownCtx);
  return (
    <span onClick={() => ctx?.setOpen(!ctx.open)} className="cursor-pointer">
      {children}
    </span>
  );
}

export function DropdownMenuContent({
  children,
  className,
  align: _align,
}: {
  children: React.ReactNode;
  className?: string;
  align?: "start" | "center" | "end";
}) {
  const ctx = React.useContext(DropdownCtx);
  if (!ctx?.open) return null;
  return (
    <div
      className={cn(
        "absolute right-0 mt-2 min-w-[10rem] rounded-md border border-neutral-200 bg-white p-1 shadow-lg z-50",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DropdownMenuItem({
  children,
  className,
  onClick,
  onSelect,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  onSelect?: () => void;
}) {
  const ctx = React.useContext(DropdownCtx);
  return (
    <div
      onClick={() => {
        onClick?.();
        onSelect?.();
        ctx?.setOpen(false);
      }}
      className={cn(
        "cursor-pointer rounded px-2 py-1.5 text-sm hover:bg-neutral-100",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DropdownMenuLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("px-2 py-1.5 text-xs font-semibold text-neutral-500", className)}>{children}</div>;
}

export function DropdownMenuSeparator({ className }: { className?: string }) {
  return <div className={cn("my-1 h-px bg-neutral-200", className)} />;
}
