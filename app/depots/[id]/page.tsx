"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { dailySales, depots as seed } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/format";
import { readDepots, readSales } from "@/lib/storage";
import type { DailySale, Depot } from "@/types";

export default function DepotDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [depot, setDepot] = useState<Depot | null>(null);
  const [sales, setSales] = useState<DailySale[]>([]);
  useEffect(() => { const d = readDepots(seed).find((item) => item.id === id) ?? null; setDepot(d); setSales(readSales(dailySales).filter((item) => item.depotId === id)); }, [id]);
  if (!depot) return <AppShell title="Detail Depot"><div className="rounded-xl border border-dashed border-[#d0d5dd] bg-white p-10 text-center">Depot tidak ditemukan.</div></AppShell>;
  const total = sales.reduce((sum, item) => sum + item.price, 0);
  return <AppShell title={depot.name} subtitle="Detail depot pelanggan"><div className="space-y-5"><section className="rounded-xl border border-[#e4e7ec] bg-white p-6"><h2 className="text-lg font-bold">{depot.name}</h2><p className="mt-1 text-sm text-[#667085]">{depot.owner}</p><div className="mt-6 grid gap-4 sm:grid-cols-4"><Info label="No. HP" value={depot.phone || "-"} /><Info label="Alamat" value={depot.address || "-"} /><Info label="Status" value={depot.status} /><Info label="Total penjualan" value={formatCurrency(total)} /></div></section><section className="overflow-hidden rounded-xl border border-[#e4e7ec] bg-white"><div className="border-b border-[#eef0f3] p-5"><h3 className="font-semibold">Riwayat Penjualan</h3></div>{sales.length ? sales.map((row) => <div key={row.id} className="flex flex-col gap-2 border-b border-[#eef0f3] p-5 last:border-0 md:flex-row md:justify-between"><div><p className="font-medium">{formatDate(row.date)}</p><p className="text-sm text-[#667085]">{row.plateNumber} • {row.notes || "-"}</p></div><p className="font-semibold">{formatCurrency(row.price)}</p></div>) : <p className="p-8 text-center text-sm text-[#667085]">Belum ada penjualan.</p>}</section><Link href="/depots" className="inline-block text-sm font-semibold text-[#0f766e]">← Kembali</Link></div></AppShell>;
}

function Info({ label, value }: { label: string; value: string }) { return <div><p className="text-xs text-[#667085]">{label}</p><p className="mt-1 text-sm font-medium">{value}</p></div>; }
