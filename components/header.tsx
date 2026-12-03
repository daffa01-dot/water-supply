"use client";
import { Menu, UserCircle } from "lucide-react";

export function Header({ title, subtitle, onMenu }: { title: string; subtitle?: string; onMenu: () => void }) {
  return <header className="flex min-h-20 items-center justify-between border-b border-[#e4e7ec] bg-white px-5 md:px-8">
    <div className="flex items-center gap-3"><button aria-label="Buka menu" onClick={onMenu} className="rounded-lg p-2 text-[#667085] lg:hidden"><Menu size={20} /></button><div><h1 className="text-xl font-bold tracking-tight">{title}</h1>{subtitle && <p className="mt-1 text-sm text-[#667085]">{subtitle}</p>}</div></div>
    <div className="flex items-center gap-3"><div className="hidden h-8 w-px bg-[#e4e7ec] sm:block" /><div className="flex items-center gap-2"><UserCircle size={30} className="text-[#98a2b3]" /><div className="hidden sm:block"><p className="text-xs font-semibold">Admin</p><p className="text-[11px] text-[#667085]">Pengelola</p></div></div></div>
  </header>;
}
