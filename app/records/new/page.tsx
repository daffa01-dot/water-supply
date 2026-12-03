"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { depots, dailySales } from "@/lib/mock-data";
import { createId } from "@/lib/ids";
import { readDepots, readSales, writeSales } from "@/lib/storage";
import { validateSaleInput } from "@/lib/validation";
import { today } from "@/lib/format";
import type { Depot } from "@/types";

export default function NewRecordPage() {
  const [available, setAvailable] = useState<Depot[]>([]);
  const [date, setDate] = useState(today());
  const [depotId, setDepotId] = useState("");
  const [plate, setPlate] = useState("");
  const [price, setPrice] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  useEffect(() => { const list = readDepots(depots).filter((d) => d.status === "AKTIF"); setAvailable(list); setDepotId(list[0]?.id ?? ""); }, []);
  const save = (event: FormEvent) => { event.preventDefault(); const depot = available.find((d) => d.id === depotId); const errorMessage = validateSaleInput({ date, depotId, plateNumber: plate, price }); if (errorMessage || !depot) return setError(errorMessage || "Depot tidak ditemukan."); const amount = Number(price); const sales = readSales(dailySales); const next = [{ id: createId("S"), date, depotId: depot.id, depotName: depot.name, plateNumber: plate.trim().toUpperCase(), price: amount, notes: notes.trim() }, ...sales]; writeSales(next); window.location.href = "/records"; };
  return <AppShell title="Tambah Penjualan" subtitle="Catat satu transaksi penjualan air."><form onSubmit={save} className="mx-auto max-w-3xl rounded-xl border border-[#e4e7ec] bg-white p-6 md:p-8"><div className="grid gap-5 md:grid-cols-2"><Field label="Tanggal"><input required className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field><Field label="Nama Depot"><select required className="input" value={depotId} onChange={(e) => setDepotId(e.target.value)}><option value="">Pilih depot</option>{available.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></Field><Field label="No. Polisi"><input required className="input" value={plate} onChange={(e) => setPlate(e.target.value)} placeholder="BA 1234 XX" /></Field><Field label="Harga"><input required min="0" className="input" type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="100000" /></Field><div className="md:col-span-2"><Field label="Keterangan"><textarea className="input min-h-24" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Opsional" /></Field></div></div>{error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<div className="mt-6 flex justify-end gap-3"><Link href="/records" className="rounded-lg border border-[#d0d5dd] px-4 py-2.5 text-sm font-semibold">Batal</Link><button className="rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white">Simpan penjualan</button></div></form></AppShell>;
}

function Field({ label, children }: { label: string; children: ReactNode }) { return <label className="block"><span className="mb-1.5 block text-sm font-medium text-[#344054]">{label}</span>{children}</label>; }
