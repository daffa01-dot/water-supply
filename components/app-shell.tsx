"use client";
import { useState } from "react";
import type { ReactNode } from "react";
import { Header } from "./header";
import { Sidebar } from "./sidebar";

export function AppShell({ children, title, subtitle }: { children: ReactNode; title: string; subtitle?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="flex min-h-screen"><Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} /><main className="min-w-0 flex-1"><Header title={title} subtitle={subtitle} onMenu={() => setMenuOpen(true)} /><div className="p-5 md:p-8">{children}</div></main></div>;
}
