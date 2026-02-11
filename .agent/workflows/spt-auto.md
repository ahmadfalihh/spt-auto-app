---
description: How to use the SPT Auto Generator app
---

# SPT Auto Generator - Workflow

// turbo-all

## Cara Menjalankan Aplikasi

1. Buka file `index.html` di browser (Chrome/Edge/Firefox):
```
start "c:\Users\user\Documents\Bismillah2025SarengUmateKanjengNabiMuhammad\SPT auto\index.html"
```

## Cara Mengisi Data SPT

### 1. Nomor Surat
- Isi nomor surat tugas di field "Nomor Surat Tugas"
- Contoh format: `000.1.2.3/47780/205.5/2025`

### 2. Dasar Hukum
- Isi masing-masing dasar hukum di textarea yang tersedia
- Klik **"+ Tambah Dasar"** untuk menambah item baru
- Klik tombol **✕** untuk menghapus item
- Biasanya ada 3 dasar hukum:
  1. Peraturan Daerah tentang APBD
  2. Peraturan Gubernur tentang Penjabaran APBD
  3. Dokumen DPPA-SKPD

### 3. Daftar Personil
- Setiap personil memiliki field: Nama, Pangkat/Golongan, NIP, Jabatan
- Pilih tipe NIP: **NIP** (PNS), **NIP PPPK**, atau **NIP PTT-PK**
- Klik **"+ Tambah Personil"** untuk menambah personil baru
- Klik tombol **✕** pada card personil untuk menghapus

### 4. Tujuan / Untuk
- Isi deskripsi tujuan tugas secara lengkap
- Contoh: "Melaksanakan Tugas sebagai Panitia Pelaksanaan Kegiatan..."
- Isi kalimat penutup (default: "Demikian untuk dilaksanakan dengan penuh tanggung jawab.")

### 5. Penandatangan
- Isi Kota dan Tanggal surat
- Isi Jabatan, Nama, Pangkat/Golongan, dan NIP penandatangan
- Tanggal otomatis diformat ke format Indonesia (contoh: 13 Oktober 2025)

## Cara Mencetak / Export PDF

### Cetak langsung:
1. Klik tombol **🖨️ Cetak / Print PDF** di bawah form
2. Pada dialog print browser:
   - Pilih printer atau **"Save as PDF"**
   - Pastikan ukuran kertas: **A4**
   - Margin: **Default** (sudah diatur oleh CSS)
   - Hilangkan centang "Headers and footers"
3. Klik **Print** atau **Save**

### Shortcut keyboard:
- Tekan **Ctrl + P** untuk langsung membuka dialog print

## Fitur Tambahan

### Save & Load Otomatis
- Data otomatis tersimpan di **localStorage** browser
- Saat membuka ulang app, data terakhir akan dimuat kembali

### Export/Import JSON
- Klik **📂 Import** untuk memuat data dari file `.json`
- Klik **💾 Export** untuk menyimpan data ke file `.json`
- Berguna untuk backup atau berbagi template antar komputer

### Reset Data
- Klik **🗑️ Reset** untuk menghapus semua data dan mulai dari awal
- Akan ada konfirmasi sebelum data dihapus

## Struktur File

```
SPT auto/
├── index.html      # Halaman utama (form + preview)
├── style.css       # Styling UI + A4 print layout
├── app.js          # Logic aplikasi
└── assets/
    └── logo-jatim.png  # Logo Provinsi Jawa Timur
```

## Spesifikasi Cetak

- **Ukuran kertas**: A4 (210mm × 297mm)
- **Margin**: Top 20mm, Right 20mm, Bottom 20mm, Left 30mm
- **Font**: Times New Roman, 12pt
- **Spasi**: 1.5 line spacing
