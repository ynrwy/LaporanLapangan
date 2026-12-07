# Aplikasi Laporan Kondisi Lapangan

Aplikasi mobile untuk mencatat kondisi suatu lokasi di lapangan. Dibuat dengan **React Native (Expo)** dan **TypeScript**, dengan penyimpanan data lokal menggunakan **SQLite** (`expo-sqlite`), sehingga data tetap tersimpan di perangkat dan aplikasi bisa dipakai tanpa koneksi internet.

## Fitur

- **Create**: menambah laporan baru (lokasi, status kondisi, catatan).
- **Read**: menampilkan daftar semua laporan, terbaru di atas.
- **Update**: mengubah laporan yang sudah tersimpan.
- **Delete**: menghapus laporan dengan konfirmasi.
- Status kondisi berwarna: **Aman** (hijau), **Perlu Perbaikan** (oranye), **Bahaya** (merah).

## Teknologi

- React Native + Expo (file-based routing dengan Expo Router)
- TypeScript
- expo-sqlite (API modern: `openDatabaseAsync`, `execAsync`, `runAsync`, `getAllAsync`)
- react-native-safe-area-context

## Struktur Proyek

```
LaporanLapangan/
├── database.ts          # Inisialisasi database dan fungsi CRUD
├── src/
│   └── app/
│       └── index.tsx    # Tampilan utama (form + daftar laporan)
├── package.json
└── README.md
```

## Cara Menjalankan

### 1. Persiapan

- Pasang **Node.js** (disarankan versi LTS).
- Pasang aplikasi **Expo Go** di HP (Android/iOS), atau siapkan emulator Android.
- Pastikan HP dan laptop terhubung ke **jaringan Wi-Fi yang sama**.

### 2. Pasang dependensi

```bash
npm install
```

Jika `expo-sqlite` atau `react-native-safe-area-context` belum terpasang:

```bash
npx expo install expo-sqlite react-native-safe-area-context
```

### 3. Jalankan aplikasi

```bash
npx expo start
```

Jika muncul error cache, jalankan dengan cache dibersihkan:

```bash
npx expo start -c
```

### 4. Buka di perangkat

- **HP**: scan QR code yang muncul di terminal menggunakan **Expo Go**.
- **Emulator Android**: tekan `a` di terminal.

> **Catatan:** jangan membuka lewat browser (tekan `w`). SQLite di web membutuhkan konfigurasi tambahan dan masih eksperimental, sehingga aplikasi ini dijalankan di HP atau emulator.

## Cara Menggunakan

1. **Tambah laporan**: isi *Lokasi / Titik Pantau*, pilih *Status Kondisi*, tulis *Catatan*, lalu tekan **Simpan Laporan**. Kolom lokasi wajib diisi.
2. **Lihat laporan**: laporan yang tersimpan muncul di daftar di bawah formulir.
3. **Edit laporan**: tekan **Edit** pada laporan, ubah isinya, lalu tekan **Update Laporan**. Tekan **Batal** untuk membatalkan.
4. **Hapus laporan**: tekan **Hapus**, lalu konfirmasi.

## Tampilan Aplikasi

### 1. Aplikasi tanpa data

Tampilan awal saat belum ada laporan yang tersimpan.

<img src="https://github.com/user-attachments/assets/bf10d41e-50da-4fa7-af5d-5571fd687d94" alt="Aplikasi tanpa data" width="300" />

### 2. Aplikasi dengan data

Tampilan daftar setelah beberapa laporan ditambahkan.

<img src="https://github.com/user-attachments/assets/621f1698-0034-4f13-8ae4-d310ab2666f9" alt="Aplikasi dengan data" width="300" />

### 3. Aplikasi tambah / edit data

Tampilan formulir saat menambah laporan baru atau mengedit laporan yang sudah ada.

<img src="https://github.com/user-attachments/assets/e82de84a-fc4c-403d-b920-6a2217bb32a1" alt="Aplikasi tambah dan edit data" width="300" />

## Struktur Database

Tabel `laporan` pada file `laporan_lapangan.db`:

| Kolom       | Tipe    | Keterangan                                |
|-------------|---------|-------------------------------------------|
| `id`        | INTEGER | Primary key, auto increment               |
| `lokasi`    | TEXT    | Nama lokasi / titik pantau (wajib)        |
| `kondisi`   | TEXT    | Aman / Perlu Perbaikan / Bahaya           |
| `deskripsi` | TEXT    | Catatan temuan di lapangan                |
| `tanggal`   | TEXT    | Waktu laporan dibuat (format Indonesia)   |

## Referensi

- [Dokumentasi Expo](https://docs.expo.dev/)
- [Dokumentasi Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [Expo Router](https://docs.expo.dev/router/introduction)
