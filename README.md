#  Dashboard Energi Terbarukan Indonesia

Dashboard visualisasi data berbasis web yang menampilkan perkembangan dan komposisi
kapasitas pembangkit **Energi Baru Terbarukan (EBT)** di Indonesia, dibuat dengan
**HTML, CSS, JavaScript, dan Chart.js**.

🔗 **Live demo (Vercel):** https://tugas-visualisasi-data.vercel.app/

---

## Judul & Tujuan Dashboard

**Judul:** Dashboard Energi Terbarukan Indonesia (2018–2023)

**Tujuan:** menyajikan informasi kapasitas pembangkit energi terbarukan di Indonesia
secara ringkas dan mudah dipahami, sehingga pembaca dapat melihat:
1. Sumber EBT mana yang paling besar kapasitasnya.
2. Bagaimana tren pertumbuhan total kapasitas EBT dari tahun ke tahun.
3. Seberapa besar porsi EBT dibanding energi fosil dalam total kapasitas nasional.

---

## Sumber & Deskripsi Dataset

Data dikompilasi dari sumber terbuka/resmi:

- **IRENA** — *Renewable Energy Statistics 2023 / Statistical Profile Indonesia*
  ([tautan](https://www.irena.org/IRENADocuments/Statistical_Profiles/Asia/Indonesia_Asia_RE_SP.pdf))
- **Kementerian ESDM** — data kapasitas pembangkit EBT nasional
- **Ember** (via S&P Global / Databoks) — komposisi kapasitas pembangkit nasional

Dataset berisi kapasitas terpasang pembangkit listrik dalam satuan **Megawatt (MW)**,
mencakup lima jenis EBT (air/hidro, bioenergi, panas bumi, surya, angin), tren total
kapasitas EBT 2018–2023, dan perbandingan kapasitas energi fosil vs terbarukan tahun 2023.

> Catatan: beberapa nilai tahun antara (2019–2021) merupakan estimasi karena perbedaan
> definisi dan tanggal potong antar sumber. Data tersimpan di [`js/data.js`](js/data.js).

---

## Penjelasan Masing-masing Visualisasi

| Chart | Jenis | Yang ditampilkan |
|-------|-------|------------------|
| **Kapasitas Terpasang EBT per Jenis (2023)** | Bar Chart | Membandingkan besar kapasitas antar sumber EBT. Hidro terlihat paling dominan, diikuti bioenergi dan panas bumi. |
| **Tren Total Kapasitas EBT Nasional** | Line Chart | Menampilkan perubahan total kapasitas EBT dari 2018 hingga 2023 — tren naik namun relatif lambat (±9,4 GW → ±13,3 GW). |
| **Komposisi Kapasitas Pembangkit (2023)** | Pie Chart | Menunjukkan proporsi energi fosil (±86%) dibanding energi terbarukan (±14%) dari total kapasitas pembangkit nasional. |

Setiap chart dilengkapi judul, label sumbu/legenda, tooltip interaktif, dan warna yang
konsisten agar informasi mudah dibaca.

---

## Teknologi

- **HTML5** — struktur halaman
- **CSS3** — layout grid responsif (desktop & mobile)
- **JavaScript (ES6)** — logika & pengisian data
- **[Chart.js v4](https://www.chartjs.org/)** — rendering grafik (via CDN)

---

## Struktur Proyek

```
.
├── index.html        
├── css/
│   └── style.css     
├── js/
│   ├── data.js       
│   └── main.js       
└── README.md
```

---

## Menjalankan Secara Lokal

Cukup buka `index.html` di browser. Atau jalankan server statis sederhana:

```bash
# Python 3
python -m http.server 8000
# lalu buka http://localhost:8000
```

---

## Deployment (GitHub + Vercel)

1. Push source code ke repository GitHub.
2. Masuk ke [vercel.com](https://vercel.com) → **Add New → Project** → impor repository.
3. Framework Preset: **Other** (situs statis, tanpa build command).
4. Klik **Deploy** → aplikasi langsung dapat diakses melalui URL publik.

Langkah lengkap ada pada panduan terpisah saat proyek diserahkan.

---

##  Screenshot

<img width="959" height="472" alt="Screenshot 2026-12-26 145131" src="https://github.com/user-attachments/assets/1eaf9f27-5566-43d4-80dc-f0925fee72ab" />

<img width="959" height="470" alt="Screenshot 2026-12-26 145203" src="https://github.com/user-attachments/assets/c5200db4-0bc3-4f14-893f-0b092435e753" />
