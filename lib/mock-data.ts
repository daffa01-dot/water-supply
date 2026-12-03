import type { DailySale, Depot } from "@/types";

export const depots: Depot[] = [
  { id: "DPT-001", name: "QIR JNIE", owner: "Budi Santoso", phone: "0812 3456 7890", address: "Jl. Mawar No. 12", status: "AKTIF" },
  { id: "DPT-002", name: "EMBUN", owner: "Siti Rahma", phone: "0821 4455 6677", address: "Jl. Melati No. 8", status: "AKTIF" },
  { id: "DPT-003", name: "AIBES", owner: "Andi Pratama", phone: "0857 1122 3344", address: "Jl. Kenanga No. 21", status: "AKTIF" },
  { id: "DPT-004", name: "ALSTAR", owner: "Rina Lestari", phone: "0813 9988 7766", address: "Jl. Anggrek No. 4", status: "AKTIF" },
  { id: "DPT-005", name: "RAHMAT", owner: "Rahmat", phone: "0812 1111 2222", address: "Jl. Melur No. 5", status: "AKTIF" },
  { id: "DPT-006", name: "LAMRO", owner: "Lamro", phone: "0812 3333 4444", address: "Jl. Nusa No. 9", status: "AKTIF" },
];

export const dailySales: DailySale[] = [
  sale("S-001", "2026-12-01", "DPT-001", "QIR JNIE", "BA 1201 XX", 280000, ""),
  sale("S-002", "2026-12-01", "DPT-002", "EMBUN", "BA 1202 XX", 250000, ""),
  sale("S-003", "2026-12-02", "DPT-003", "AIBES", "BA 1203 XX", 270000, ""),
  sale("S-004", "2026-12-02", "DPT-004", "ALSTAR", "BA 1204 XX", 260000, ""),
  sale("S-005", "2026-12-02", "DPT-001", "QIR JNIE", "BA 1201 XX", 280000, ""),
  sale("S-006", "2026-12-03", "DPT-002", "EMBUN", "BA 1202 XX", 250000, ""),
];

function sale(id: string, date: string, depotId: string, depotName: string, plateNumber: string, price: number, notes: string): DailySale {
  return { id, date, depotId, depotName, plateNumber, price, notes };
}
