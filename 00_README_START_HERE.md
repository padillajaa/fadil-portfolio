# Fadil Fradika — Portfolio Foundation

Dokumen ini adalah fondasi produk, desain, konten, dan instruksi awal untuk membangun personal portfolio Fadil Fradika.

## Tujuan paket

Paket ini disiapkan agar Google Antigravity dapat memahami siapa pemilik website, tujuan website, arah visual, struktur konten, aturan teknis, dan batasan klaim sebelum menulis kode.

## Keputusan utama

- **Tipe website:** personal professional portfolio.
- **Positioning:** Information Systems student connecting business needs, systems, and technology.
- **Arah visual:** Quietly Futuristic Editorial — editorial minimal yang dipadukan dengan detail interface digital.
- **Arsitektur:** static-first, tanpa database dan tanpa custom admin panel pada versi pertama.
- **Framework:** Astro + TypeScript.
- **Konten:** Astro Content Collections dengan Markdown/MDX dan schema validation.
- **Styling:** Tailwind CSS bila versi stabil kompatibel, dipadukan dengan custom CSS untuk identitas visual.
- **Motion:** CSS dan Web Animations/API native terlebih dahulu; gunakan library tambahan hanya bila benar-benar memberi nilai.
- **Editor dan coding agent:** Visual Studio Code + Google Antigravity extension.
- **Hosting kandidat:** Cloudflare Pages atau Vercel. Belum diputuskan.

## Cara menggunakan

1. Ekstrak folder ini di komputer.
2. Buat folder proyek baru, misalnya `~/Projects/fadil-portfolio`.
3. Buka folder proyek tersebut di Visual Studio Code.
4. Pastikan Google Antigravity extension sudah terpasang dan sudah login.
5. Salin isi `04_ANTIGRAVITY_START_PROMPT.md` ke Antigravity.
6. Minta agent membaca seluruh dokumen di paket ini sebelum membuat perubahan.
7. Tinjau implementation plan yang dibuat agent sebelum menyetujui pekerjaan multi-file.

## Urutan dokumen

| File | Fungsi |
|---|---|
| `01_PRODUCT_BLUEPRINT.md` | Tujuan produk, persona, positioning, sitemap, fitur, dan arsitektur. |
| `02_DESIGN_SYSTEM.md` | Prinsip visual, warna, tipografi, layout, motion, gesture, dan aksesibilitas. |
| `03_CONTENT_SPECIFICATION.md` | Profil, skill, pengalaman, proyek, draft copy, dan informasi yang masih perlu dikonfirmasi. |
| `04_ANTIGRAVITY_START_PROMPT.md` | Prompt awal yang siap ditempel ke Google Antigravity. |
| `05_AGENT_RULES.md` | Aturan kerja agar agent tidak membuat website generik atau mengarang informasi. |

## Informasi yang sengaja belum diisi

Jangan mengarang informasi berikut. Gunakan placeholder sementara dan minta konfirmasi sebelum dipublikasikan:

- Email publik.
- URL LinkedIn dan GitHub yang benar.
- Foto profil dan foto kegiatan.
- Tanggal/periode pasti pengalaman MBKM dan kepengurusan.
- Screenshot asli, diagram, dan tautan demo setiap proyek.
- Status final masing-masing proyek pada saat website diluncurkan.
- Pilihan domain dan hosting.

## Catatan penting

Paket ini adalah fondasi dan instruksi implementasi, bukan klaim bahwa website sudah dibuat atau dipublikasikan. Website lama tidak boleh ditimpa sebelum source code-nya diperiksa dan dicadangkan.
