"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ClipboardList, Droplets, LayoutDashboard } from "lucide-react";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/records", label: "Penjualan Air", icon: ClipboardList },
  { href: "/depots", label: "Data Depot", icon: Building2 },
];

export function Sidebar({ open = false, onClose }: { open?: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  return <>
    {open && <button aria-label="Tutup menu" className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={onClose} />}
    <aside className={`${open ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-[#e4e7ec] bg-white transition-transform lg:static lg:translate-x-0`}>
      <div className="flex h-20 items-center gap-3 border-b border-[#eef0f3] px-6"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6f4f1] text-[#0f766e]"><Droplets size={22} /></div><div><p className="text-sm font-bold">Tirta Gambir</p><p className="text-xs text-[#667085]">Penjualan Air</p></div></div>
      <nav className="flex-1 space-y-1 px-3 py-5">{items.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={onClose} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${pathname === href ? "bg-[#e6f4f1] text-[#0f766e]" : "text-[#667085] hover:bg-[#f5f7f9]"}`}><Icon size={18} />{label}</Link>)}</nav>
      <div className="border-t border-[#eef0f3] p-4 text-xs text-[#98a2b3]">Pencatatan penjualan & rekap pendapatan</div>
    </aside>
  </>;
}
