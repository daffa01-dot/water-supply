"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";
import { dailySales, depots } from "@/lib/mock-data";
import { currentMonth, formatCurrency, formatDate } from "@/lib/format";
import { getDailyRevenue, getMonthlyRevenue } from "@/lib/revenue";
import { readSales, writeSales } from "@/lib/storage";
import type { DailySale } from "@/types";

export default function RecordsPage() {
  const [sales, setSales] = useState<DailySale[]>([]);
  const [month, setMonth] = useState(currentMonth());
  const [depotId, setDepotId] = useState("ALL");
  useEffect(() => setSales(readSales(dailySales)), []);
  const filtered = useMemo(() => sales.filter((s) => s.date.startsWith(month) && (depotId === "ALL" || s.depotId === depotId)), [sales, month, depotId]);
  const daily = getDailyRevenue(filtered);
  const total = getMonthlyRevenue(filtered, month);
  const remove = (id: string) => { if (!window.confirm("Hapus transaksi ini?")) return; const next = sales.filter((s) => s.id !== id); setSales(next); writeSales(next); };
  return <AppShell title="Penjualan Air" subtitle="Catat penjualan dari seluruh depot dan lihat rekap pendapatannya.">
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-xl border border-[#e4e7ec] bg-white p-4 md:flex-row md:items-end md:justify-between">
        <div className="grid gap-3 sm:grid-cols-2"><label className="text-xs font-medium text-[#667085]">Bulan<input className="input mt-1.5" type="month" value={month} onChange={(e) => setMonth(e.target.value)} /></label><label className="text-xs font-medium text-[#667085]">Depot<select className="input mt-1.5" value={depotId} onChange={(e) => setDepotId(e.target.value)}><option value="ALL">Semua depot</option>{depots.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label></div>
        <Link href="/records/new" className="rounded-lg bg-[#0f766e] px-4 py-2.5 text-center text-sm font-semibold text-white">+ Tambah penjualan</Link>
      </div>
      <SalesTable sales={filtered} onDelete={remove} />
      <RevenueSection daily={daily} total={total} month={month} />
      <div className="no-print flex flex-col gap-3 border-t border-[#e4e7ec] pt-5 sm:flex-row"><button onClick={() => window.print()} className="rounded-lg border border-[#d0d5dd] bg-white px-5 py-2.5 text-sm font-semibold">Print</button><button onClick={() => window.print()} className="rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white">PDF</button><p className="self-center text-xs text-[#667085]">PDF menggunakan dialog cetak browser → pilih “Save as PDF”.</p></div>
    </div>
  </AppShell>;
}

function SalesTable({ sales, onDelete }: { sales: DailySale[]; onDelete: (id: string) => void }) {
  if (!sales.length) return <EmptyState title="Belum ada penjualan" description="Tambahkan transaksi atau pilih bulan/depot lain." />;
  return <section className="overflow-hidden rounded-xl border border-[#e4e7ec] bg-white"><div className="overflow-x-auto"><table className="w-full min-w-[780px] text-left text-sm"><thead className="bg-[#fafbfc] text-xs text-[#667085]"><tr>{["No", "Tanggal", "Nama Depot", "No. Polisi", "Harga", "Keterangan", "Aksi"].map((h) => <th key={h} className="px-5 py-3">{h}</th>)}</tr></thead><tbody>{sales.map((sale, index) => <tr key={sale.id} className="border-t border-[#eef0f3]"><td className="px-5 py-4">{index + 1}</td><td className="px-5 py-4">{formatDate(sale.date)}</td><td className="px-5 py-4 font-semibold">{sale.depotName}</td><td className="px-5 py-4">{sale.plateNumber}</td><td className="px-5 py-4 font-semibold">{formatCurrency(sale.price)}</td><td className="px-5 py-4 text-[#667085]">{sale.notes || "-"}</td><td className="px-5 py-4"><div className="flex gap-3"><Link className="font-semibold text-[#0f766e]" href={`/records/${sale.id}`}>Detail</Link><button className="font-semibold text-red-600" onClick={() => onDelete(sale.id)}>Hapus</button></div></td></tr>)}</tbody></table></div></section>;
}

function RevenueSection({ daily, total, month }: { daily: ReturnType<typeof getDailyRevenue>; total: number; month: string }) {
  let accumulated = 0;
  return <section className="space-y-4"><div className="grid gap-4 md:grid-cols-3"><SummaryCard label="Pendapatan Harian" value={formatCurrency(daily.at(-1)?.totalAmount ?? 0)} note="Total pada hari terakhir yang tercatat." /><SummaryCard label="Pendapatan Bulanan" value={formatCurrency(total)} note="Akumulasi seluruh transaksi bulan terpilih." /><SummaryCard label="Total Bulanan" value={formatCurrency(total)} note={`Total akhir ${month}.`} /></div><div className="overflow-hidden rounded-xl border border-[#e4e7ec] bg-white"><div className="border-b border-[#eef0f3] p-5"><h2 className="font-semibold">Rekap Pendapatan Harian</h2><p className="mt-1 text-sm text-[#667085]">Semua depot pada tanggal yang sama dijumlahkan menjadi pendapatan harian.</p></div><div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-[#fafbfc] text-xs text-[#667085]"><tr><th className="px-5 py-3">Tanggal</th><th className="px-5 py-3">Jumlah Penjualan</th><th className="px-5 py-3">Pendapatan Harian</th><th className="px-5 py-3">Akumulasi Bulanan</th></tr></thead><tbody>{daily.map((row) => { accumulated += row.totalAmount; return <tr key={row.date} className="border-t border-[#eef0f3]"><td className="px-5 py-4">{formatDate(row.date)}</td><td className="px-5 py-4">{row.saleCount}</td><td className="px-5 py-4 font-semibold">{formatCurrency(row.totalAmount)}</td><td className="px-5 py-4 font-semibold">{formatCurrency(accumulated)}</td></tr>; })}</tbody><tfoot><tr className="border-t-2 border-[#d0d5dd] bg-[#fafbfc]"><td colSpan={2} className="px-5 py-4 font-bold">TOTAL BULANAN</td><td className="px-5 py-4 font-bold">{formatCurrency(total)}</td><td className="px-5 py-4 font-bold">{formatCurrency(total)}</td></tr></tfoot></table></div></div></section>;
}

function SummaryCard({ label, value, note }: { label: string; value: string; note: string }) {
  return <div className="rounded-xl border border-[#e4e7ec] bg-white p-5"><p className="text-sm text-[#667085]">{label}</p><p className="mt-2 text-xl font-bold">{value}</p><p className="mt-1 text-xs text-[#98a2b3]">{note}</p></div>;
}
