# Design System — Quietly Futuristic Editorial

## 1. Design intent

Buat pengalaman yang terasa matang, berkarakter, dan sangat terkurasi. Arah visual menggabungkan editorial minimal (tipografi, whitespace, grid, komposisi asimetris) dengan detail interface digital (metadata, index, status label, garis konektor, diagram sederhana, dan interaksi responsif).

Kesan yang dituju:
- Sophisticated, bukan ramai.
- Teknologis, bukan sci-fi generik.
- Personal, bukan template agensi.
- Interaktif, bukan penuh gimmick.
- Percaya diri, tetapi tidak arogan.

## 2. Visual concept

**Name:** Quietly Futuristic Editorial

**Visual metaphor:** A personal field journal for business, systems, and digital work.

Gunakan layout seperti publikasi editorial modern yang memuat case studies dan artefak proses. Sisipkan detail kecil yang mengingatkan pada interface produk digital: nomor bagian, label kategori, status proyek, garis tipis, mini process diagram, dan metadata.

Hindari:
- Template kartu Bootstrap yang semua komponennya identik.
- Gradient ungu/biru sebagai latar hampir semua section.
- Neon glow, blur glass, orb 3D, dan blob dekoratif tanpa fungsi.
- Ilustrasi AI generik untuk menyamarkan ketiadaan bukti proyek.
- Logo teknologi berlebihan sebagai pengganti penjelasan kontribusi.
- Animasi yang membuat website terasa seperti demo efek.

## 3. Color direction

Gunakan light theme sebagai tampilan default. Siapkan dark theme yang benar-benar didesain, bukan sekadar membalik warna.

### Light theme tokens

| Token | Suggested value | Usage |
|---|---|---|
| `--color-canvas` | `#F4F2ED` | Background utama warm off-white |
| `--color-surface` | `#FBFAF7` | Panel dan card |
| `--color-ink` | `#17191D` | Teks utama |
| `--color-muted` | `#737780` | Teks sekunder |
| `--color-line` | `#DAD8D1` | Border dan divider |
| `--color-accent` | `#315BDB` | Cobalt accent, CTA, active state |
| `--color-accent-soft` | `#E5EBFF` | Highlight halus |
| `--color-success` | `#34765A` | Status positif, secukupnya |

### Dark theme tokens

| Token | Suggested value | Usage |
|---|---|---|
| `--color-canvas` | `#111318` | Background utama |
| `--color-surface` | `#191D25` | Panel dan card |
| `--color-ink` | `#F2F1ED` | Teks utama |
| `--color-muted` | `#A1A6B0` | Teks sekunder |
| `--color-line` | `#303541` | Border dan divider |
| `--color-accent` | `#8EA5FF` | Accent untuk dark theme |
| `--color-accent-soft` | `#202A49` | Highlight halus |

Angka ini adalah titik awal. Pastikan kontras diuji sebelum final.

## 4. Typography

Arah tipografi:
- Display/headings: Space Grotesk atau keluarga sans modern yang memiliki karakter geometris tetapi tetap terbaca.
- Body/UI: Inter atau sans-serif netral yang sangat terbaca.
- Mono: JetBrains Mono atau IBM Plex Mono hanya untuk metadata kecil, nomor indeks, label status, dan detail teknis.

Rules:
- Hero headline fluid sekitar 48–88px; page headings 36–64px; section headings 28–46px.
- Card headings sekitar 20–26px; lead copy 18–22px; body copy 16–18px.
- Metadata dan label mono minimal 13px; gunakan JetBrains Mono hanya untuk label singkat dan detail teknis.
- Heading besar, tetapi jangan sampai menjadi poster yang mengorbankan pemahaman.
- Body text nyaman dibaca dengan line-height sekitar 1.6–1.75.
- Batasi lebar paragraf panjang agar tidak terlalu melebar.
- Hindari penggunaan uppercase untuk semua teks.
- Gunakan font weight dan ukuran untuk membangun hierarki, bukan warna berlebihan.

## 5. Layout and spacing

- Gunakan fluid container dengan max-width editorial yang konsisten.
- Desktop memakai grid 12 kolom; tablet 8 kolom; mobile 4 kolom.
- Sisipkan komposisi asimetris yang terkontrol: hero split, project feature yang bergantian, dan case study dengan sidebar metadata.
- Gunakan whitespace yang terasa lapang.
- Gunakan garis tipis sebagai pembagi konten.
- Radius cenderung kecil sampai sedang; hindari semua elemen menjadi pill atau kartu membulat besar.
- Pastikan layout tidak hanya bagus pada satu ukuran layar.

## 6. Signature UI elements

1. **Index labels:** `01 / INTRODUCTION`, `02 / SELECTED WORK`.
2. **Project metadata:** category, status, role, year (hanya bila tersedia).
3. **Editorial project cards:** ukuran visual bervariasi, bukan grid seragam untuk semua proyek.
4. **Process strip:** understand → structure → design → collaborate → improve.
5. **Progress indicator:** indikator posisi halaman yang tipis dan tidak mengganggu.
6. **Contextual hover label:** misalnya `VIEW CASE STUDY` pada desktop project card.
7. **Clean theme switcher:** light/dark, dengan label yang mudah dipahami.
8. **Mobile navigation sheet:** ringkas, jelas, dapat ditutup dengan Escape, dan fokus keyboard terkelola.

## 7. Motion and interaction direction

Motion harus membuat antarmuka terasa hidup dan responsif. Gunakan prinsip:
- Fast feedback untuk hover/focus: sekitar 120–200 ms.
- Transition komponen: sekitar 180–320 ms.
- Page/hero transition yang lebih terasa: sekitar 350–650 ms jika tidak menghambat.
- Easing lembut, tanpa bounce berlebihan.
- Gerakan kecil lebih baik daripada pergerakan besar yang mengalihkan perhatian.

### Hero
- Headline dapat muncul dengan stagger ringan (per baris atau per frasa).
- Intro eyebrow dan CTA masuk dengan delay singkat.
- Elemen editorial/diagram tipis boleh bergerak lambat, tetapi tidak mengganggu keterbacaan.
- Jangan memakai animasi teks yang membuat headline sulit dibaca atau terindeks.

### Navigation
- Navbar dapat berubah dari transparan/bersih menjadi solid saat scroll jika kontras diperlukan.
- Active section indicator harus halus dan jelas.
- Page transition dapat memakai native View Transitions/Astro routing bila kompatibel.
- Pastikan back/forward browser bekerja wajar.

### Project cards
- Image crop/reveal halus ketika hover.
- Gambar dapat scale sangat kecil (sekitar 1.02–1.04), tidak berlebihan.
- Title, arrow, atau label `VIEW CASE` memberikan feedback.
- Klik/tap seluruh card harus memiliki target yang cukup besar.
- Pada mobile, semua informasi penting terlihat tanpa hover.

### Case study
- Gambar dan konten masuk dengan ritme yang teratur.
- Sticky project metadata boleh digunakan di layar lebar bila membantu orientasi.
- Process diagram harus statis/terbaca dan tidak bergantung pada animasi untuk menyampaikan makna.

### Gestures
- Gunakan gesture hanya ketika affordance-nya jelas.
- Swipe boleh digunakan untuk galeri gambar atau rail project, tetapi selalu sediakan tombol/indikator alternatif.
- Jangan mengubah perilaku scroll utama browser.
- Jangan membuat navigasi penting hanya dapat ditemukan melalui hover atau gesture.
- Jangan menghalangi swipe-back browser pada perangkat mobile.

## 8. Accessibility and reduced motion

Wajib:
- Hormati `prefers-reduced-motion: reduce`.
- Semua navigasi dan kontrol bisa digunakan dengan keyboard.
- Focus state terlihat jelas.
- Gunakan semantic HTML (`nav`, `main`, `section`, `article`, `footer`, heading hierarchy).
- Tombol memiliki nama yang jelas; icon-only button wajib punya accessible label.
- Jangan menggunakan warna sebagai satu-satunya indikator status.
- Jangan mengunci scroll.
- Jangan menyembunyikan cursor native.
- Hindari hover-only content.
- Pastikan kontras teks dan control memadai.
- Gunakan alt text yang menjelaskan isi gambar, bukan keyword stuffing.

## 9. Mobile UX

Mobile bukan versi desktop yang diperkecil.
- Susun ulang hero agar headline dan CTA cepat terlihat.
- Gunakan menu yang mudah dijangkau dan tidak menutupi konten.
- Project card menjadi urutan vertikal atau rail yang bisa di-swipe dengan affordance yang jelas.
- Hindari hover-only reveal.
- Pastikan target sentuh nyaman.
- Jaga animasi tetap ringan untuk perangkat dengan performa terbatas.
- Kurangi parallax dan gerakan dekoratif.

## 10. UI components to design

- Navigation bar + mobile menu.
- Hero headline, introduction, CTA.
- Section heading with index label.
- Featured project card (large and compact variants).
- Project metadata row.
- Category filter chips.
- Skill/capability group.
- Experience timeline item.
- Process diagram/strip.
- Case study media block.
- Theme toggle.
- Contact link group.
- Footer.
- 404 page.

## 11. Technical implementation guidance

- Gunakan CSS custom properties untuk design tokens.
- Tailwind boleh mempercepat layout, tetapi jangan biarkan seluruh desain terasa seperti utility-class template.
- Prioritaskan CSS transitions dan native APIs.
- Gunakan Astro View Transitions/client navigation secara selektif dan sesuai dokumentasi versi Astro yang terpasang.
- Tambahkan library motion hanya jika native CSS tidak cukup.
- Jangan memasang Three.js, WebGL, GSAP, atau library animasi berat hanya untuk membuat efek dekoratif. Jika ada kebutuhan khusus, jelaskan manfaat dan biaya performanya terlebih dahulu.
- Uji animasi dengan reduced motion dan pada perangkat mobile.

## 12. Quality bar

Sebelum menyatakan desain selesai, periksa:
- Konsistensi grid, spacing, typography, dan radius.
- Semua komponen punya hover, focus, active, disabled (jika relevan), dan responsive state.
- Tidak ada layout shift yang mencolok.
- Animasi tidak memblokir interaksi.
- Konten mudah dipindai.
- Proyek memiliki visual yang relevan dan tidak mengarang screenshot.
- Setiap halaman punya identitas visual konsisten tetapi tidak terasa copy-paste.
