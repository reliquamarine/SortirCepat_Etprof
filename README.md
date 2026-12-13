# Sortir Cepat — Bukan Sekadar Tong

> **Mini-Game Web Edukatif Pemilahan Sampah Berbasis Browser.**  
> Uji insting dan kecepatanmu dalam memilah aneka sampah sehari-hari sebelum sampai ke Tempat Pemrosesan Akhir (TPA).

---

## 🌐 Alamat Website

- **Deployment:** [https://sortircepat.vercel.app](https://sortircepat.vercel.app)

---

## 📖 Ringkasan Proyek (Project Overview)

Banyak masyarakat beranggapan bahwa memilah sampah cukup dengan membuangnya ke tong sampah terdekat. Faktanya, banyak barang sehari-hari yang sering salah kaprah—misalnya struk thermal yang dikira kertas daur ulang padahal mengandung lapisan kimia BPA, atau kardus pizza berminyak yang tidak bisa lagi diproses oleh pabrik bubur kertas.

**Sortir Cepat** menempatkan pemain sebagai petugas sortir di garda depan pemilahan sampah. Dalam batas waktu **60 detik**, pemain harus mengategorikan berbagai sampah ke dalam tiga tong yang tepat secara cepat dan akurat, sekaligus menjaga kesehatan bumi dari ancaman pencemaran.

---

## 🎮 Alur Permainan (Gameplay Flow)

```
[ Landing Page ]
       │
       ▼ (Klik "Mulai Sortir")
[ Gameplay 60 Detik ] ── (Salah Pilih / Kena Jebakan) ──► [ Toast Feedback 2.8s ]
       │                                                         │
       ▼ (Waktu Habis / Nyawa Bumi Habis)                         ▼ (Permainan Berlanjut)
[ Layar Akhir (End Screen) ]
       │
       ├─► [ Edukasi & Bedah Fakta Jebakan ]
       ├─► [ Bagikan Skor (Web Share / Salin Teks) ]
       └─► [ Tombol "Main Lagi" (Reset Tanpa Reload) ]
```

---

## ✨ Fitur-Fitur Utama

1. **Simulasi Sortir 60 Detik yang Nyata & Responsif**:
   - Timer hitung mundur 60 detik yang berjalan real-time dengan peringatan visual ketika waktu tersisa $\le$ 10 detik.
2. **Sistem Pengacakan Kartu Tanpa Duplikasi (TrashDeck Shuffler)**:
   - Database berisi **40 item sampah harian** (10 Organik, 10 Daur Ulang, 20 Residu & B3) lengkap dengan komposisi material, estimasi bobot simulasi, serta penjelasan ilmiah/regulatif (**PP No. 27 Tahun 2020**).
   - Menggunakan algoritma *Fisher-Yates Bag/Deck Randomizer*, menjamin setiap item muncul tepat 1 kali dalam satu siklus tanpa pengulangan acak yang merugikan pemain. Dilengkapi proteksi batas siklus (*boundary swap*).
3. **Tiga Zona Kategori Tong Pemilahan**:
   - **Tong Hijau — Organik**: Sisa makanan, kulit buah, dedaunan, cangkang telur, dan materi alami mudah terurai.
   - **Tong Kuning — Daur Ulang**: Botol plastik PET bersih & pipih, kardus paket kering, kaleng minuman aluminium, dan botol kaca bersih.
   - **Tong Merah — Residu & B3**: Sampah berminyak/kotor (kardus pizza), sachet multilayer, tisu bekas, popok, sedotan, serta limbah B3 beracun (baterai bekas, obat kedaluwarsa, lampu neon).
4. **Metode Kontrol Multi-Platform**:
   - **Desktop Keyboard**: Tombol Panah Kiri (`←`) / `A` untuk Organik, Panah Bawah (`↓`) / `S` untuk Daur Ulang, Panah Kanan (`→`) / `D` untuk Residu.
   - **Touchscreen**: Tap tombol tong langsung pada perangkat mobile/tablet.
   - **Drag-and-Drop & Swipe Card**: Kartu sampah dapat di-drag langsung ke tong pilihan atau di-swipe ke arah kiri, bawah, dan kanan dengan indikator visual dinamis.
5. **Sistem Skor, Combo Multiplier & Kesehatan Bumi**:
   - Akumulasi skor berdasarkan ketepatan dan kecepatan respons.
   - Combo streak yang meningkatkan skor multiplier hingga 2.0x.
   - Bar **Kesehatan Bumi (Nyawa 🌍)**: Pemain memiliki 5 nyawa bumi yang berkurang saat salah memilah. Jika kesehatan bumi mencapai 0, permainan berakhir lebih awal. Setiap streak 5 jawaban benar memulihkan 1 nyawa bumi.
6. **Sistem Item Jebakan Edukatif & Feedback Singkat**:
   - Menghadapi jebakan miskonsepsi umum masyarakat (*struk belanja thermal, gelas kopi kertas, kardus berminyak, kantong teh celup, dll.*).
   - Menampilkan pop-up edukasi ringkas selama 2.8 detik berisi alasan utama kesalahan tanpa membekukan timer atau menghalangi input pemain.
7. **Layar Akhir Reflektif & Bedah Jebakan (End Screen)**:
   - Estimasi bobot simulasi: menampilkan total kilogram sampah yang berhasil **dipilah dengan tepat** (`totalWeightKg`) serta rincian bobot sampah **organik & daur ulang** yang berpotensi dialihkan dari TPA (`divertedWeightKg`).
   - Tab filter: melihat *Semua* item yang muncul di sesi permainan atau hanya item yang membuat pemain *Terkecoh*.
   - Panel detail interaktif: Membedah komposisi material, estimasi bobot per item, miskonsepsi umum, dampak nyata di fasilitas daur ulang, bedah fakta ilmiah, dan langkah aksi nyata mulai besok.
   - **Tampilan Adaptif Desktop & HP Portrait**: Mode desktop/landscape menampilkan daftar dan panel detail secara berdampingan (kiri-kanan), sedangkan mode HP portrait menggunakan sistem **pop-down / expandable accordion** agar nyaman dibaca tanpa scroll panjang.
   - Tiga kebiasaan utama yang paling berdampak bagi pelestarian lingkungan.
8. **Rekor Pribadi (Local High Score) & Fitur Share Score**:
   - Menyimpan Best Score pemain secara lokal di `localStorage` (`sortircepat_high_score`, dimulai dari `0`) lengkap dengan validasi data dan badge indikator **Rekor Baru!** pada End Screen.
   - Tombol **Bagikan Skor** dengan integrasi ganda: menggunakan **Web Share API** bawaan untuk mobile/tablet dan fallback **Clipboard API** (salin teks) otomatis untuk desktop.
9. **Audio Synthesizer Mandiri**:
   - Efek suara interaktif (*chime jawaban benar, nada combo streak, buzzer salah, alarm waktu kritis, dan victory sound*) dibangun menggunakan browser **Web Audio API** native tanpa ketergantungan file MP3 eksternal. Tersedia tombol mute/unmute audio.

---

## 🛠️ Tech Stack

- **Frontend Core**: [React 19](https://react.dev/) (`^19.3.1`)
- **Build Tool & Dev Server**: [Vite 8](https://vite.dev/) (`^8.4.0`)
- **Language**: JavaScript (ES Modules)
- **Styling**: Vanilla CSS dengan Desain Sistem Berbasis Variabel Token, CSS Grid, Flexbox, & Media Queries Responsif
- **Typography**: [Google Fonts — Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- **Icons**: [Lucide React](https://lucide.dev/) (`^1.16.0`)
- **Visual Effects**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) (`^1.9.4`)
- **Audio Engine**: Native Browser Web Audio API
- **Linter & Code Quality**: [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) (`^1.94.0`)

---

## 📂 Struktur Direktori Proyek

```
sortircepat/
├── public/
│   └── sortircepat.png          # Logo dan favicon resmi aplikasi
├── src/
│   ├── assets/
│   │   └── sortircepat.png      # Asset gambar logo navbar
│   ├── components/
│   │   ├── EndScreen.jsx        # Layar hasil akhir, statistik & bedah edukasi
│   │   ├── Gameplay.jsx         # Engine logika bermain, timer 60s & state game
│   │   ├── InstantFeedbackToast.jsx # Toast pop-up edukasi ringkas (2.8s)
│   │   ├── ItemIcon.jsx         # Komponen mapping ikon barang sampah
│   │   ├── LandingPage.jsx      # Tampilan halaman awal (Hero & info kategori)
│   │   ├── Navbar.jsx           # Header navigasi, logo, rekor skor & kontrol suara
│   │   ├── SortingBins.jsx      # Tiga tong sampah interaktif (dropzone & shortcut)
│   │   └── TrashCard.jsx        # Kartu barang interaktif (drag, swipe, & animasi)
│   ├── data/
│   │   └── trashItems.js        # Database 40 sampah harian, TrashDeck, & hitung bobot
│   ├── utils/
│   │   ├── audio.js             # Web Audio API sound synthesizer
│   │   └── storage.js           # Manajemen rekor skor & preferensi di localStorage
│   ├── App.css                  # Desain sistem & styling menyeluruh
│   ├── App.jsx                  # Root state machine (Landing -> Gameplay -> EndScreen)
│   ├── index.css                # CSS reset & konfigurasi typography
│   └── main.jsx                 # Entry point React DOM
├── test/
│   └── verify-game.mjs          # Automated unit test untuk validasi logic & database
├── .gitignore                   # Konfigurasi file & folder yang diabaikan Git
├── .oxlintrc.json               # Konfigurasi linter Oxlint
├── index.html                   # HTML template utama & deklarasi font/favicon
├── package.json                 # Dependency & scripts npm
├── vite.config.js               # Konfigurasi build Vite
└── README.md                    # Dokumentasi lengkap proyek
```

---

## 🚀 Panduan Instalasi & Menjalankan Proyek

### Prasyarat
- [Node.js](https://nodejs.org/) versi 18 atau yang lebih baru.
- npm (bawaan dari instalasi Node.js).

### 1. Clone Repository
```bash
git clone <repository-url>
cd sortircepat
```

### 2. Instalasi Dependency
```bash
npm install
```

### 3. Menjalankan Mode Development
```bash
npm run dev
```
Buka browser dan akses alamat lokal yang ditampilkan di terminal (umumnya `http://localhost:5173/`).

### 4. Menjalankan Automated Verification Test
```bash
node test/verify-game.mjs
```

### 5. Memeriksa Kualitas Kode (Linter)
```bash
npm run lint
```

### 6. Membangun Versi Produksi & Preview
```bash
npm run build
npm run preview
```

---

## 🤝 Panduan Pengembangan (Development Notes)

### Menambahkan Item Sampah Baru
Untuk menambahkan item sampah baru ke dalam permainan, buka file `src/data/trashItems.js` dan tambahkan objek baru ke dalam array `TRASH_ITEMS`:

```javascript
{
  id: 'nama-item-unik',
  name: 'Nama Sampah',
  category: 'organik' | 'daur_ulang' | 'residu',
  composition: 'Bahan material pembentuk',
  isTrap: true | false,
  isB3: true | false,
  weightKg: 0.2, // Estimasi berat rata-rata dalam kg
  icon: 'nama-icon-lucide', // Harus terdaftar di src/components/ItemIcon.jsx
  clue: 'Petunjuk visual singkat pada kartu',
  shortFeedback: 'Alasan singkat maksimal 1 kalimat untuk notifikasi toast saat salah',
  misconception: 'Miskonsepsi yang sering terjadi di masyarakat',
  recyclingImpact: 'Dampak jika salah masuk ke fasilitas pengolahan',
  scientificFact: 'Fakta ilmiah atau riset rujukan',
  actionTip: 'Langkah nyata kebiasaan ramah lingkungan',
}
```
Sistem `TrashDeck` secara otomatis akan menyertakan item baru tersebut ke dalam tumpukan kartu yang diacak.

---

## 📄 Lisensi (License)

Lisensi untuk project ini belum ditentukan secara publik (*to be determined* oleh pemilik repository).
