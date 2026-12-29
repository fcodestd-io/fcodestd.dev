# Fcode.Dev — Web Portfolio

Website portfolio jasa pembuatan website & web app. Next.js + Tailwind CSS 4.

## Menjalankan

```bash
pnpm install
pnpm dev
```

Buka http://localhost:3000. Build produksi: `pnpm build` lalu `pnpm start`.

## Mengubah isi

Semua teks, harga, project, testimoni, dan FAQ ada di satu file: `lib/content.ts`.

Yang wajib diganti sebelum online:

- `site.whatsapp` dan `site.email` (kontak)
- `testimonials` (saat ini contoh)
- `plans` dan `faqs` (sesuaikan harga & kebijakan)
- `projects` (tambahkan screenshot asli di `public/projects/` bila ada)

Warna dan font ada di `app/globals.css` (variabel `--paper`, `--ink`, `--flame`, dst.) dan `app/layout.tsx`.
