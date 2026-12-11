# Optic Learning Center (proyek siap VS Code)

Situs statis (HTML, CSS, JavaScript biasa). Tidak ada proses build. Isi (data) dipisah dari kode.

## Struktur dan fungsinya
```
optic-learning-center/
├─ index.html                  Beranda (kartu menu)
├─ modul/index.html            Penampil modul belajar
├─ latihan/index.html          Latihan soal interaktif
├─ simulasi/index.html         Simulasi pemilihan lensa
├─ admin/importer-katalog.html Alat: Excel katalog menjadi katalog.json
├─ data/                       <<< SEMUA ISI ADA DI SINI (yang sering Anda ubah)
│  ├─ modul/
│  │  ├─ manifest.json         Daftar modul (dibuat otomatis, jangan diedit tangan)
│  │  └─ faset/                Satu folder = satu modul
│  │     ├─ modul.json         Isi modul (bab, tabel, kotak, soal)
│  │     ├─ images/            Gambar modul ini
│  │     └─ md/                Versi Markdown (opsional)
│  ├─ soal/bank-soal.json      Bank soal latihan
│  └─ katalog/
│     ├─ katalog.json          Data lensa yang dibaca simulasi
│     └─ template-katalog-lensa.xlsx   Template untuk diisi dari katalog asli
├─ assets/                     Kode dan tampilan (jarang diubah)
│  ├─ css/ (modul.css, site.css)
│  └─ js/  (modul-renderer.js, simulasi.js, nav.js, xlsx.full.min.js)
├─ tools/buat-manifest.mjs     Skrip pembuat manifest modul
└─ netlify.toml
```

## Urutan kerja di VS Code
1. Instal VS Code, lalu ekstensi **Live Server** (akan disarankan otomatis saat folder dibuka).
2. **File > Open Folder** dan pilih folder `optic-learning-center`.
3. Klik kanan `index.html` > **Open with Live Server**. Situs terbuka di browser dan menyegar otomatis saat file disimpan.
   (Halaman tidak jalan jika dibuka dengan klik dua kali, karena membaca data lewat server.)

## Pekerjaan rutin
| Yang ingin dilakukan | Yang diubah | Perintah |
|---|---|---|
| Memperbaiki teks atau tabel modul | `data/modul/faset/modul.json` | tidak ada |
| Mengganti gambar modul | file di `data/modul/faset/images/` (nama sama) | tidak ada |
| Menambah soal | `data/soal/bank-soal.json` | tidak ada |
| Mengganti data lensa | isi Excel, buka `admin/importer-katalog.html`, unduh, timpa `data/katalog/katalog.json` | tidak ada |
| Menambah modul baru | salin folder `data/modul/faset` jadi `data/modul/nama-baru`, edit `modul.json` dan gambarnya | `node tools/buat-manifest.mjs` |
| Mengubah warna / tampilan | `assets/css/modul.css` (variabel di bagian atas) | tidak ada |

`node tools/buat-manifest.mjs` juga memeriksa: id bab ganda dan gambar yang hilang. Perlu Node.js terpasang, tetapi hanya untuk perintah ini.

## Deploy ke Netlify
- Dengan Git: commit folder ini ke repo, hubungkan ke Netlify (tanpa build command, publish directory `.`).
- Tanpa Git: seret folder ini ke halaman Netlify Drop.

## Menyatukan dengan situs Anda yang sekarang
- **Paling aman:** taruh seluruh isi folder ini sebagai situs baru, atau sebagai subfolder (misalnya `/belajar/`) pada situs lama, lalu tautkan dari menu lama. Menu atas di proyek ini dibuat otomatis oleh `assets/js/nav.js`, jadi jalur tetap benar di subfolder.
- CSS modul dibatasi di dalam `.om-modul`, jadi tidak mengubah halaman lain.

## Catatan data
- `katalog.json` bawaan adalah **contoh ilustrasi** (merek "CONTOH"), bukan data resmi merek lensa mana pun.
- Foto 1 dan Foto 2 di modul berasal dari gambar yang Anda kirim. Pastikan Anda memiliki hak pakainya.
