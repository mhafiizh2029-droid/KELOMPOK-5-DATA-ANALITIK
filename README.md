# KELOMPOK-5-DATA-ANALITIK

# Project Kelompok 5 — TalentScope Dashboard Lowongan Kerja TI

Project ini berisi dashboard web statis untuk menampilkan hasil analisis lowongan kerja bidang TI.

## Struktur utama
- `index.html` — mengarahkan pengunjung ke dashboard.
- `dashboard/` — HTML, CSS, JavaScript, dan `data.json` yang digunakan dashboard.
- `data/` — dataset CSV dan hasil audit.
- `manual_review_v3.xlsx` — file pemeriksaan manual.
- `analysis_scripts/` — skrip Python analisis/scraping lama (arsip; tidak dijalankan oleh Vercel).
- `vercel.json` — konfigurasi deployment sebagai situs statis.

## Upload ke GitHub dan deploy ke Vercel
1. Ekstrak ZIP.
2. Buka folder `PROJECT_KELOMPOK_5_VERCEL_FIX`.
3. Upload **isi folder ini** ke root repository GitHub. Jangan upload ZIP dan jangan membuat folder pembungkus tambahan di dalam repository.
4. Pastikan `index.html`, `vercel.json`, `dashboard/`, dan `data/` terlihat langsung di halaman utama repository.
5. Di Vercel, import repository.
6. Pada pengaturan project pilih **Framework Preset: Other**.
7. Atur **Root Directory** ke `./`.
8. Build Command dan Install Command dikosongkan (Override dimatikan jika tersedia). Output Directory isi `.`.
9. Deploy ulang.

## Catatan penting
- Project Vercel ini adalah dashboard statis HTML/CSS/JavaScript; skrip Python di `analysis_scripts/` hanya arsip pipeline analisis dan tidak dijalankan saat deployment.
- Jangan memindahkan skrip Python kembali ke root repository.
- Dashboard membaca `dashboard/data.json`. Jika data CSV/Excel diubah, `dashboard/data.json` perlu diperbarui juga.
- Untuk menjalankan lokal, buka `dashboard/index.html` atau jalankan `python -m http.server 8000` dari root folder, lalu buka `http://localhost:8000/dashboard/`.
