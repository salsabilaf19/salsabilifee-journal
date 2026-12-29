# Nomad Meridian by Salsa

Situs jurnal pribadi dan catatan perjalanan berbasis **Astro**, dengan manajemen konten lewat **Decap CMS** di `/admin/` yang menyimpan artikel sebagai Markdown di `src/content/journal`. Dirancang untuk **soft launch** bertahap dengan dukungan dwibahasa (**English** sebagai default di `/` dan **Bahasa Indonesia** di `/id/`), mode terang/gelap, serta ruang kolaborasi lintas negara.

## Fitur & Arsitektur Konten

- **Dwibahasa & Tema:** Navigasi *pill bar* responsif dengan peralihan bahasa (`EN` default, `ID` di `/id/`) dan *toggle* mode terang/gelap berbasis CSS variables serta `localStorage`.
- **Halaman Utama & Profil:** Beranda (`/`, `/id/`), halaman profil penulis (`/about`, `/id/about`) dengan `AuthorStrip`, dan halaman kolaborasi (`/work-with-me`, `/id/work-with-me`).
- **Koleksi Jurnal:** Artikel disimpan dalam format Markdown di `src/content/journal` dan mengikuti skema Astro.
- **Status Draft:** Artikel dengan status draft tidak ditampilkan di halaman publik.
- **Media Unggahan:** Gambar yang diunggah melalui CMS tersimpan di `public/images/journal`.
- **Alur Publikasi:** Setiap perubahan yang dipublikasikan di CMS membuat *commit* ke repository GitHub `salsabilaf19/salsabilifee-journal` (branch `main`), lalu memicu *build* ulang otomatis di platform hosting.

## Menyiapkan Admin di Vercel (OAuth GitHub)

Decap CMS membutuhkan server OAuth terpisah untuk autentikasi GitHub; hosting statis/situs di Vercel saja tidak menyediakan *endpoint* OAuth bawaan.

1. **Buat GitHub OAuth App:** Atur **Authorization callback URL** ke *endpoint* `complete` milik OAuth provider. Catat **Client ID** dan **Client Secret**.
2. **Deploy OAuth Provider:** Deploy provider yang mendukung Vercel Functions (misalnya [netlify-cms-oauth-provider-node](https://github.com/bericp1/netlify-cms-oauth-provider-node)). Atur *environment variable* sesuai dokumentasi provider:
   - `OAUTH_CLIENT_ID`
   - `OAUTH_CLIENT_SECRET`
   - `ORIGIN` (domain situs di Vercel)
   - `COMPLETE_URL` (URL *endpoint* `complete` pada *deployment* OAuth provider)
3. **Konfigurasi CMS:** Di `public/admin/config.yml`, tambahkan `base_url` pada blok `backend` yang mengarah ke *origin* OAuth provider (contoh: `https://nama-oauth.vercel.app`). **Jangan** simpan `OAUTH_CLIENT_SECRET` di repository maupun konfigurasi sisi klien.
4. **Deploy & Akses:** Deploy ulang situs di Vercel, buka `/admin/`, lalu masuk menggunakan akun GitHub yang memiliki akses tulis ke repository.
