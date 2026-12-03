import type { LucideIcon } from "lucide-react";

export function StatCard({ label, value, note, icon: Icon }: { label: string; value: string; note: string; icon: LucideIcon }) {
  return <div className="rounded-xl border border-[#e4e7ec] bg-white p-5"><div className="flex items-start justify-between"><div><p className="text-sm text-[#667085]">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></div><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e6f4f1] text-[#0f766e]"><Icon size={20} /></div></div><p className="mt-3 text-xs text-[#667085]">{note}</p></div>;
}
