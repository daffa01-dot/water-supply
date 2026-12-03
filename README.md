# Tirta Gambir — Water Supply Frontend

Aplikasi frontend sederhana untuk mencatat penjualan air kepada depot, menghitung pendapatan harian dan bulanan, serta mencetak laporan.

## Fitur
- Dashboard ringkas.
- Penjualan Air: tambah, lihat detail, hapus, filter bulan/depot.
- Rekap pendapatan harian dan bulanan otomatis.
- Print dan Save as PDF melalui dialog cetak browser.
- Data Depot: tambah dan lihat detail.
- Penyimpanan lokal menggunakan localStorage.
- Validasi input untuk transaksi dan depot.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Struktur data utama

Penjualan mengikuti format laporan:

`No | Tanggal | Nama Depot | No. Polisi | Harga | Keterangan`

Pendapatan harian menjumlahkan seluruh transaksi pada tanggal yang sama. Pendapatan bulanan menjumlahkan seluruh pendapatan harian pada bulan terpilih.

## Catatan
Versi ini sengaja dibuat sederhana dan belum menggunakan backend/database. Data tersimpan pada browser melalui localStorage.
