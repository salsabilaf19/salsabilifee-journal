# Salsa Journal

Situs jurnal berbasis Astro. Artikel dikelola lewat Decap CMS di `/admin/` dan disimpan sebagai Markdown di `src/content/journal`.

## Menyiapkan admin di Vercel

CMS sudah diarahkan ke repository GitHub `salsabilaf19/salsabilifee-journal` pada branch `main`. Vercel akan membangun ulang situs setelah CMS menyimpan perubahan ke GitHub.

Decap CMS memerlukan OAuth server untuk login ke GitHub. Vercel hosting situs saja tidak menyediakan endpoint OAuth tersebut. Ikuti langkah berikut:

1. Deploy OAuth provider yang mendukung Vercel Functions, misalnya [netlify-cms-oauth-provider-node](https://github.com/bericp1/netlify-cms-oauth-provider-node) yang direferensikan dokumentasi Decap. Atur environment variable provider sesuai README proyek tersebut: `OAUTH_CLIENT_ID`, `OAUTH_CLIENT_SECRET`, `ORIGIN` (domain situs Vercel), dan `COMPLETE_URL` (URL endpoint complete pada deployment OAuth provider).
2. Buat GitHub OAuth App. **Authorization callback URL** harus menunjuk ke endpoint `complete` milik OAuth provider tersebut. Simpan Client ID dan Client Secret sebagai environment variable provider di Vercel OAuth deployment.
3. Di `public/admin/config.yml`, tambahkan `base_url` pada `backend` dengan origin deployment OAuth provider, contohnya `https://nama-oauth.vercel.app`. Jangan masukkan GitHub Client Secret ke repository atau konfigurasi browser.
4. Deploy ulang situs jurnal di Vercel. Buka `/admin/` dan login dengan akun GitHub yang punya akses tulis ke repository.

Form admin mengikuti skema Astro. Gambar yang diunggah masuk ke `public/images/journal`; artikel draft tidak tampil di publik. CMS membuat commit ke GitHub dan Vercel membangun ulang situs setelah perubahan dipublikasikan.

Untuk menjalankan admin lokal, jalankan `npm run dev` lalu buka `/admin/`. Login GitHub tetap memerlukan OAuth provider yang sudah dikonfigurasi.

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
