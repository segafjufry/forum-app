# Forum Diskusi (React + Redux)

Submission Dicoding: Membangun Aplikasi React dengan Redux.
API: https://forum-api.dicoding.dev/v1/

## 🚀 Live Demo

**https://forum-app-green.vercel.app/**

## Menjalankan

```bash
npm install
npm run dev      # development
npm run lint     # cek ESLint (Airbnb), harus 0 error
npm run build    # build produksi
```

## Struktur

- `src/api/`         pemanggilan REST API
- `src/states/`      Redux (store, slice, thunk)
- `src/components/`  komponen UI reusable
- `src/pages/`       halaman
- `src/hooks/`       custom hook

## Fitur

- Register, login, logout
- Daftar thread, detail thread + komentar, buat thread, buat komentar
- Vote thread dan komentar (optimistic update dengan rollback bila gagal)
- Filter thread berdasarkan kategori (murni di sisi front-end)
- Halaman leaderboard
- Loading indicator

## Pengujian

```bash
npm test          # unit + integration (Vitest + React Testing Library)
npm run e2e       # End-to-End login (Cypress; dev server dijalankan otomatis)
npm run cy:open   # Cypress dengan antarmuka
npm run storybook # katalog komponen
```

- Setiap berkas pengujian diawali komentar skenario pengujian.
- E2E memakai `cy.intercept`, jadi tidak membutuhkan akun sungguhan.
- Ekosistem React yang dipakai: **Storybook** (stories komponen) dan **Cypress**.

## CI/CD

- **CI:** `.github/workflows/ci.yml` (GitHub Actions) menjalankan lint dan `npm test`
  pada setiap pull request ke branch `master`. Nama check: `automation-test-job`.
- **CD:** repository dihubungkan ke Vercel. `vercel.json` mengarahkan semua
  rute ke `index.html` agar React Router berjalan.
- **Branch protection:** branch `master` mewajibkan pull request dan check
  `automation-test-job` lulus sebelum merge.

## Screenshot bukti

Letakkan di folder `screenshot/`:

- `1_ci_check_error.png`
- `2_ci_check_pass.png`
- `3_branch_protection.png`
