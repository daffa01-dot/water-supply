"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { dailySales } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/format";
import { readSales, writeSales } from "@/lib/storage";
import type { DailySale } from "@/types";

export default function RecordDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [sale, setSale] = useState<DailySale | null>(null);
  useEffect(() => setSale(readSales(dailySales).find((item) => item.id === id) ?? null), [id]);
  if (!sale) return <AppShell title="Detail Penjualan"><div className="rounded-xl border border-dashed border-[#d0d5dd] bg-white p-10 text-center"><p className="font-semibold">Transaksi tidak ditemukan</p><Link className="mt-4 inline-block font-semibold text-[#0f766e]" href="/records">Kembali ke penjualan</Link></div></AppShell>;
  const remove = () => { if (!window.confirm("Hapus transaksi ini?")) return; writeSales(readSales(dailySales).filter((item) => item.id !== sale.id)); router.push("/records"); };
  return <AppShell title="Detail Penjualan" subtitle={`${sale.depotName} • ${formatDate(sale.date)}`}><div className="mx-auto max-w-3xl rounded-xl border border-[#e4e7ec] bg-white p-6"><div className="border-b border-[#eef0f3] pb-5"><p className="text-xs text-[#667085]">NOMOR PENJUALAN</p><p className="mt-1 text-lg font-bold">{sale.id}</p></div><dl className="mt-6 grid gap-5 sm:grid-cols-2"><Info label="Tanggal" value={formatDate(sale.date)} /><Info label="Depot" value={sale.depotName} /><Info label="No. Polisi" value={sale.plateNumber} /><Info label="Harga" value={formatCurrency(sale.price)} /><Info label="Keterangan" value={sale.notes || "-"} /></dl><div className="mt-6 flex flex-wrap justify-end gap-3"><Link href="/records" className="rounded-lg border border-[#d0d5dd] px-4 py-2.5 text-sm font-semibold">Kembali</Link><button onClick={() => window.print()} className="rounded-lg border border-[#d0d5dd] px-4 py-2.5 text-sm font-semibold">Print / PDF</button><button onClick={remove} className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white">Hapus</button></div></div></AppShell>;
}

function Info({ label, value }: { label: string; value: string }) { return <div><dt className="text-xs text-[#667085]">{label}</dt><dd className="mt-1 font-medium">{value}</dd></div>; }
