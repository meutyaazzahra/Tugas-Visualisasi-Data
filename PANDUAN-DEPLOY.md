# 🚀 Panduan Deployment — GitHub + Vercel

Ikuti langkah berikut untuk mem-publish dashboard agar bisa diakses lewat URL publik.

---

## BAGIAN 1 — Upload ke GitHub

### Opsi A — Lewat Website GitHub (paling mudah, tanpa Git)
1. Buka [github.com](https://github.com) → login → klik tombol hijau **New** (repository baru).
2. Isi **Repository name**, contoh: `dashboard-energi-terbarukan`.
3. Pilih **Public** → klik **Create repository**.
4. Di halaman repo baru, klik **uploading an existing file**.
5. Seret (drag-and-drop) SEMUA isi folder proyek ini:
   `index.html`, folder `css/`, folder `js/`, `README.md`, `.gitignore`, folder `screenshots/`.
6. Klik **Commit changes**. Selesai ✅

### Opsi B — Lewat Git (command line)
Jalankan di dalam folder proyek (`Visualisasi Data`):

```powershell
git init
git add .
git commit -m "Dashboard energi terbarukan Indonesia"
git branch -M main
git remote add origin https://github.com/USERNAME/dashboard-energi-terbarukan.git
git push -u origin main
```

> Ganti `USERNAME` dengan username GitHub Anda, dan buat dulu repo kosong di GitHub (tanpa README) untuk mendapatkan URL `origin`.

---

## BAGIAN 2 — Deploy ke Vercel

1. Buka [vercel.com](https://vercel.com) → **Sign Up / Log In** → pilih **Continue with GitHub**.
2. Di dashboard Vercel, klik **Add New…** → **Project**.
3. Pilih repository `dashboard-energi-terbarukan` → klik **Import**.
4. Pada layar konfigurasi:
   - **Framework Preset:** `Other`
   - **Build Command:** kosongkan
   - **Output Directory:** kosongkan (biarkan default)
5. Klik **Deploy** dan tunggu ± 30 detik.
6. Vercel memberi URL publik, contoh: `https://dashboard-energi-terbarukan.vercel.app` ✅

> Setiap kali Anda push perubahan baru ke GitHub, Vercel otomatis re-deploy.

---

## BAGIAN 3 — Finalisasi

1. **Uji URL** di browser desktop **dan** smartphone — pastikan ketiga chart muncul.
2. Tempel URL Vercel ke bagian **Live demo** pada [`README.md`](README.md).
3. Ambil screenshot tampilan yang sudah berjalan (atau pakai yang ada di folder `screenshots/`).

---

## ✅ Checklist Pengumpulan Tugas

- [ ] Link repository GitHub (publik)
- [ ] Link aplikasi Vercel (dapat diakses)
- [ ] Screenshot dashboard berjalan
- [ ] README.md (judul, tujuan, sumber dataset, penjelasan visualisasi, link deploy)
- [ ] Diuji di desktop & smartphone
