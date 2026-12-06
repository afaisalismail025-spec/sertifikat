# Generator Sertifikat DDI — Workshop Hari Guru Nasional
Aplikasi statis (HTML/CSS/JS terpisah) yang mengubah **hanya nama** pada sertifikat,
mengunduh **PDF A4 landscape**, dan mencatat pembuatnya ke **Google Spreadsheet**
(ID: 1ROAkZjmF_pE4K1FzR3O9LYv3Orh8Zk5AeHoN3N2X8PQ).

## Cara Pasang
1. Buat repo baru di GitHub (mis. `sertifikat-ddi`), upload semua file ini.
2. GitHub → Settings → Pages → Source: `main` branch → folder `/ (root)` → Save.
   Situs live di `https://USERNAME.github.io/sertifikat-ddi/`.
3. Buka script.google.com → New project → tempel `gs/Code.gs` → Save →
   Deploy → New deployment → Web app → Execute as **ME** → Who has access **Anyone** →
   Copy URL `/exec` → tempel ke `js/config.js` (APPS_SCRIPT_URL).
4. (Opsional) Ganti logo: buka `index.html`, ganti `<svg class="cert-logo">`
   dengan `<img class="cert-logo" src="assets/logo-ddi.png">` agar logo asli 100% sama.
