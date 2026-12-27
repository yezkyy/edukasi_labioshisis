# Website Kenali Labio

**Kenali Faktor Risiko dan Upaya Pencegahannya**

Media edukasi kesehatan berbasis web statis dan interaktif untuk kader Posyandu dan masyarakat, dikembangkan dalam konteks penelitian di Posyandu Dahlia, Kota Bandung.

## Teknologi

- **Framework:** Astro (Static Site Generation)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3
- **Animation:** GSAP (dengan dukungan `prefers-reduced-motion`)
- **Deployment Target:** Vercel

## Menjalankan Secara Lokal

1. Install dependencies:
   ```bash
   npm install
   ```
2. Jalankan server development:
   ```bash
   npm run dev
   ```
3. Build untuk production:
   ```bash
   npm run build
   ```
4. Preview hasil build:
   ```bash
   npm run preview
   ```

## Struktur Konten & Pembaruan

Website ini bersifat statis tanpa CMS/admin panel. Pembaruan konten dilakukan melalui source code:

- **Daftar Materi:** `src/data/materials.ts` dan halaman di `src/pages/pembelajaran/`
- **Bank Soal Kuis:** `src/data/questions.ts` (saat ini berisi data demonstrasi/placeholder)
- **Logika Penilaian Kuis:** `src/scripts/quizEngine.ts`
- **FAQ:** `src/data/faq.ts`
- **Referensi Ilmiah:** `src/data/references.ts`
- **Video Edukasi:** Letakkan file `.mp4` di `public/videos/` dan hubungkan melalui prop `videoSrc` pada komponen `VideoPlayer.astro`.

## Deployment ke Vercel

1. Hubungkan repository Git ke Vercel.
2. Framework Preset: **Astro**
3. Build Command: `npm run build`
4. Output Directory: `dist`
