"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { depots as seed } from "@/lib/mock-data";
import { createId } from "@/lib/ids";
import { readDepots, writeDepots } from "@/lib/storage";
import { validateDepotInput } from "@/lib/validation";
import type { Depot } from "@/types";

export default function DepotsPage() {
  const [items, setItems] = useState<Depot[]>([]);
  const [form, setForm] = useState({ name: "", owner: "", phone: "", address: "" });
  const [error, setError] = useState("");
  useEffect(() => setItems(readDepots(seed)), []);
  const save = (event: FormEvent) => { event.preventDefault(); const errorMessage = validateDepotInput(form.name, form.owner); if (errorMessage) return setError(errorMessage); const next = [{ id: createId("DPT"), name: form.name.trim().toUpperCase(), owner: form.owner.trim(), phone: form.phone.trim(), address: form.address.trim(), status: "AKTIF" as const }, ...items]; setItems(next); writeDepots(next); setForm({ name: "", owner: "", phone: "", address: "" }); setError(""); };
  return <AppShell title="Data Depot" subtitle="Daftar depot pelanggan yang menerima pasokan air."><div className="space-y-5"><form onSubmit={save} className="rounded-xl border border-[#e4e7ec] bg-white p-5"><h2 className="font-semibold">Tambah Depot</h2><div className="mt-4 grid gap-4 md:grid-cols-4"><input className="input" placeholder="Nama depot" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /><input className="input" placeholder="Nama pemilik" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} /><input className="input" placeholder="No. HP" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /><input className="input" placeholder="Alamat" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>{error && <p className="mt-3 text-sm text-red-600">{error}</p>}<button className="mt-4 rounded-lg bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white">Tambah depot</button></form><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{items.map((depot) => <DepotCard key={depot.id} depot={depot} />)}</div></div></AppShell>;
}

function DepotCard({ depot }: { depot: Depot }) { return <div className="rounded-xl border border-[#e4e7ec] bg-white p-5"><div className="flex justify-between gap-3"><div><p className="font-semibold">{depot.name}</p><p className="mt-1 text-sm text-[#667085]">{depot.owner}</p></div><span className="rounded-full bg-[#eaf7f2] px-2.5 py-1 text-xs font-semibold text-[#087443]">{depot.status}</span></div><div className="mt-5 space-y-2 text-sm text-[#667085]"><p>{depot.phone || "No. HP belum diisi"}</p><p>{depot.address || "Alamat belum diisi"}</p></div><Link href={`/depots/${depot.id}`} className="mt-5 block border-t border-[#eef0f3] pt-4 text-sm font-semibold text-[#0f766e]">Lihat detail →</Link></div>; }
