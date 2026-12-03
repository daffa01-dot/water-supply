"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";
import { dailySales } from "@/lib/mock-data";
import { currentMonth, formatCurrency, formatDate, today } from "@/lib/format";
import { getDailyRevenue, getMonthlyRevenue } from "@/lib/revenue";
import { readSales } from "@/lib/storage";
import type { DailySale } from "@/types";
import { Banknote, Building2, ReceiptText, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  const [sales, setSales] = useState<DailySale[]>([]);
  const month = currentMonth();
  useEffect(() => setSales(readSales(dailySales)), []);
  const monthSales = useMemo(() => sales.filter((s) => s.date.startsWith(month)), [sales, month]);
  const daily = getDailyRevenue(monthSales);
  const monthly = getMonthlyRevenue(monthSales, month);
  const todayRevenue = monthSales.filter((s) => s.date === today()).reduce((sum, s) => sum + s.price, 0);
  return <AppShell title="Dashboard" subtitle="Ringkasan penjualan air dan pendapatan."><div className="space-y-6"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Pendapatan Hari Ini" value={formatCurrency(todayRevenue)} note="Total seluruh depot hari ini" icon={Banknote} /><StatCard label="Pendapatan Bulanan" value={formatCurrency(monthly)} note="Akumulasi bulan berjalan" icon={TrendingUp} /><StatCard label="Total Penjualan" value={String(monthSales.length)} note="Transaksi bulan berjalan" icon={ReceiptText} /><StatCard label="Depot Aktif Bertransaksi" value={String(new Set(monthSales.map((s) => s.depotId)).size)} note="Depot pada bulan berjalan" icon={Building2} /></div><section className="rounded-xl border border-[#e4e7ec] bg-white"><div className="flex items-center justify-between border-b border-[#eef0f3] px-5 py-4"><div><h2 className="font-semibold">Pendapatan Harian</h2><p className="mt-1 text-xs text-[#667085]">Total semua depot pada tanggal yang sama.</p></div><Link href="/records" className="text-sm font-semibold text-[#0f766e]">Lihat penjualan</Link></div><div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-[#fafbfc] text-xs text-[#667085]"><tr><th className="px-5 py-3">Tanggal</th><th className="px-5 py-3">Penjualan</th><th className="px-5 py-3">Pendapatan</th></tr></thead><tbody>{daily.map((row) => <tr key={row.date} className="border-t border-[#eef0f3]"><td className="px-5 py-4">{formatDate(row.date)}</td><td className="px-5 py-4">{row.saleCount}</td><td className="px-5 py-4 font-semibold">{formatCurrency(row.totalAmount)}</td></tr>)}</tbody></table></div></section></div></AppShell>;
}
