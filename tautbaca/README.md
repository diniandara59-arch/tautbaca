# TautBaca — Platform Membaca & Jejaring Sosial Literasi

Web app mobile-first & responsif desktop untuk membaca bersama, berbagi kutipan, menemukan teman baca sefrekuensi, dan menjaga **Shared Streak** — dibangun dengan **React + Vite + Tailwind CSS** serta design system **Sienna & Parchment**.

> Tanpa backend rumit: seluruh interaksi dan progres tersimpan otomatis di `localStorage` browser dengan data dummy realistis (Rania, Juna, Nadia, *Laut Bercerita*, *Atomic Habits*, *Filosofi Teras*, dll).

## Fitur Utama
1. **Landing Page (Publik)** — Navbar lengkap, hero editorial, fitur utama, preview matching, shared streak & baca bareng, rekomendasi buku, testimoni, dan CTA.
2. **Login & Register** — Validasi email & password, pilihan genre favorit, dan tombol **Masuk Cepat Akun Demo (Rania)**.
3. **Home / Social Feed** — Feed literasi ala Threads/Instagram lengkap dengan ringkasan target harian, filter genre, buat postingan, kutipan Literata, Like, Komentar, Simpan, dan sidebar rekomendasi teman & streak.
4. **Jelajahi Koleksi** — Pencarian real-time, filter genre, kartu buku editorial, detail buku, simpan ke koleksi, dan ajak Baca Bareng.
5. **Matching Teman Baca** — Kartu kandidat teman baca dengan persentase kecocokan, tombol `Like` & `Skip`, serta modal perayaan *Match* yang terhubung ke Chat.
6. **Pesan / Chat** — Daftar teman match, layar percakapan responsif, kirim pesan, dan tombol **Ajak Baca Bareng**.
7. **Baca Bareng (Asinkron)** — Dual progress bar, target harian & mingguan, catatan & highlight, modal **Update Progress**, simulasi progres teman, dan tautan ke Shared Streak.
8. **Komunitas & Diskusi** — Diskusi per genre, review buku, balasan komentar, Like, dan toggle **Spoiler Warning** (blur teks).
9. **Streak & Shared Streak** — Streak individu, shared streak bersama teman, catat cepat halaman harian, kalender aktivitas 28 hari, dan pengingat target.
10. **Profil** — Bio, genre favorit, koleksi buku, riwayat bacaan, postingan, daftar teman, pencapaian streak, pengaturan akun, dan reset data demo.

## Design System: Sienna & Parchment
- **Surface:** `#FCF9F4`, `#F7F1E8`, `#EFE6D8`, `#E3D5C1`, `#D1BEA3`, `#FFFFFF`
- **Teks:** `#23170E`, `#332317`, `#483424`, `#5E4632`, `#775E48`, `#967C64`, `#B59E87`
- **Aksen:** `#B85426`, `#9C441C`, `#7D3514`, `#EFC2A4`, `#F9E2D2`, `#FDF3EC`
- **Tipografi:** `Literata` (serif) & `Plus Jakarta Sans` (sans-serif)

## Cara Menjalankan Lokal
```bash
npm install
npm run dev
```

## Build Produksi
```bash
npm run build
npm run preview
```

## Push ke GitHub & Deploy ke Netlify
1. Inisialisasi & push ke repository GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial TautBaca app"
   git branch -M main
   git remote add origin https://github.com/USERNAME/tautbaca.git
   git push -u origin main
   ```
2. Buka [Netlify](https://app.netlify.com) → **Add new site** → **Import an existing project** → pilih repo **tautbaca**.
3. Netlify otomatis membaca `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - SPA redirect: `/* -> /index.html (200)`
