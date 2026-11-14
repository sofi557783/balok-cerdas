# BALOK CERDAS – Belajar Volume Balok Bareng Ka Sofi

Website pembelajaran interaktif volume balok untuk siswa kelas VIII SMP.
Dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa library tambahan.

## Cara membuka di VS Code

1. Ekstrak file ZIP, lalu buka VS Code.
2. Pilih **File → Open Folder…**, lalu pilih folder `balok-cerdas`.
3. Pasang ekstensi **Live Server** (lewat menu Extensions, ikon kotak di sebelah kiri).
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
   Website terbuka di browser, dan otomatis diperbarui setiap kali file disimpan.

Tanpa VS Code pun bisa: cukup klik dua kali `index.html`.

## Isi folder

| File | Isi |
|---|---|
| `index.html` | Beranda |
| `materi.html` | Mengenal balok (sisi, rusuk, titik sudut) |
| `rumus.html` | Rumus volume + animasi kubus satuan |
| `kalkulator.html` | Kalkulator volume & cari ukuran |
| `simulasi.html` | Simulasi slider + tantangan |
| `contoh-soal.html` | 10 contoh soal + pembahasan per tahap |
| `kuis.html` | Kuis 10 soal dengan nilai otomatis |
| `css/style.css` | Semua desain (warna, ukuran, animasi) |
| `js/` | Semua logika interaktif |
| `assets/avatar-sofi.svg` | Avatar papan tulis Ka Sofi |

## Mengubah isi yang sering diganti

- **Contoh soal** → `js/data-soal.js`
- **Soal kuis** → `js/data-kuis.js`
  (`jawaban: 0` artinya pilihan pertama yang benar; urutan pilihan diacak otomatis saat kuis.
  Jika soal di bank lebih dari 10, kuis mengambil 10 soal secara acak.)
- **Warna utama** → bagian paling atas `css/style.css` (`--navy`, `--biru`, `--langit`, `--kuning`).
