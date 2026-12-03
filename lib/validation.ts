export function validateSaleInput(input: { date: string; depotId: string; plateNumber: string; price: string }): string {
  if (!input.date) return "Tanggal wajib diisi.";
  if (!input.depotId) return "Depot wajib dipilih.";
  if (!input.plateNumber.trim()) return "Nomor polisi wajib diisi.";
  const price = Number(input.price);
  if (!input.price || !Number.isFinite(price) || price < 0) return "Harga harus berupa angka 0 atau lebih.";
  return "";
}

export function validateDepotInput(name: string, owner: string): string {
  if (!name.trim()) return "Nama depot wajib diisi.";
  if (!owner.trim()) return "Nama pemilik wajib diisi.";
  return "";
}
