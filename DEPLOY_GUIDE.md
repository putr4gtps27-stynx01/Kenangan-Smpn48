# Panduan Deploy SMPN 48 Makassar
# Gratis: Supabase + Render + Vercel

---

## LANGKAH 1 — Buat Database di Supabase

1. Buka https://supabase.com → **Start your project** → daftar/login
2. **New project** → isi nama (contoh: `smpn48`) → set password database → **Create**
3. Tunggu ~1 menit hingga ready
4. Klik **SQL Editor** di sidebar → **New query**
5. Copy seluruh isi file `supabase-schema.sql` → paste → klik **Run**
6. Klik **Project Settings** → **Database** → scroll ke **Connection string** → tab **URI**
7. Copy connection string (bentuk: `postgresql://postgres:PASSWORD@...`) → **SIMPAN**

---

## LANGKAH 2 — Push Kode ke GitHub

1. Buka https://github.com → daftar/login → **New repository**
2. Nama: `smpn48-website` → **Create repository** (biarkan kosong, jangan centang README)
3. Di Replit, buka **Shell** (terminal bawah) lalu ketik:
   ```
   git remote add origin https://github.com/USERNAME_KAMU/smpn48-website.git
   git push -u origin main
   ```
   Ganti `USERNAME_KAMU` dengan username GitHub kamu

---

## LANGKAH 3 — Deploy Backend (API) di Render

1. Buka https://render.com → daftar/login pakai GitHub
2. **New** → **Web Service** → pilih repo `smpn48-website` → **Connect**
3. Isi pengaturan:
   - **Name**: `smpn48-api`
   - **Root Directory**: (kosongkan / biarkan default)
   - **Runtime**: Node
   - **Build Command**: `npm install -g pnpm && pnpm install && pnpm --filter @workspace/api-server run build`
   - **Start Command**: `node artifacts/api-server/dist/index.mjs`
4. Di bagian **Environment Variables**, tambahkan:
   | Key | Value |
   |-----|-------|
   | `DATABASE_URL` | (paste connection string Supabase dari langkah 1) |
   | `PORT` | `3000` |
   | `NODE_ENV` | `production` |
5. **Create Web Service** → tunggu ~5 menit
6. Copy URL Render-mu (contoh: `https://smpn48-api.onrender.com`) → **SIMPAN**

---

## LANGKAH 4 — Deploy Frontend di Vercel

1. Buka https://vercel.com → daftar/login pakai GitHub
2. **Add New** → **Project** → pilih repo `smpn48-website` → **Import**
3. Isi pengaturan:
   - **Framework Preset**: Vite
   - **Root Directory**: klik **Edit** → ketik `artifacts/smpn48` → **Continue**
   - **Build Command**: `cd ../.. && pnpm install && pnpm --filter @workspace/smpn48 run build`
   - **Output Directory**: `dist/public`
4. Di **Environment Variables**, tambahkan:
   | Key | Value |
   |-----|-------|
   | `VITE_API_URL` | (paste URL Render dari langkah 3, contoh: `https://smpn48-api.onrender.com`) |
5. **Deploy** → tunggu ~3 menit → SELESAI!

---

## Hasilnya

- Website: `https://nama-project.vercel.app`
- Admin Panel: `https://nama-project.vercel.app/admin`
- Password Admin: `adminstynx27#`

## Catatan

- **Render free**: Server tidur setelah 15 menit tanpa pengunjung. Load pertama bisa ~30 detik. Normal.
- **Supabase free**: Database tidak expired selama dipakai.
- **Vercel free**: Frontend aktif 24/7 tanpa tidur.
