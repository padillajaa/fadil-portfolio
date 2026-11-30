# Product Blueprint — Fadil Fradika Portfolio

## 1. Product vision

Membangun personal portfolio yang memperkenalkan Fadil sebagai mahasiswa Sistem Informasi dengan minat pada hubungan antara bisnis, sistem, dan teknologi. Website harus menunjukkan cara berpikir, kontribusi, proses analisis, kemampuan berkolaborasi, serta pengalaman teknis secara jelas dan kredibel.

Website bukan sekadar CV online dan bukan showcase coding semata. Ia adalah representasi profesional yang membantu pengunjung memahami:

1. Siapa Fadil dan bidang apa yang sedang ia kembangkan.
2. Masalah seperti apa yang ia minati.
3. Bagaimana ia menganalisis kebutuhan dan merancang solusi.
4. Apa kontribusi nyata yang pernah ia lakukan.
5. Bagaimana pengunjung dapat menghubunginya.

## 2. Positioning

**Primary positioning:** Information Systems Student | Business & System Analysis | Digital Project Coordination

**Core idea:** Business × Systems × Technology

**Draft tagline:** “I connect business needs with thoughtful digital systems.”

**Supporting statement:** “Understanding problems, structuring requirements, and collaborating to shape practical digital solutions.”

Jangan memposisikan Fadil sebagai senior developer, expert analyst, atau project manager profesional. Ia adalah mahasiswa Sistem Informasi yang sedang membangun kompetensi dan portofolio melalui proyek akademik, organisasi, pengalaman magang, dan eksperimen teknis.

## 3. Target audiences

- Recruiter dan perusahaan yang mencari intern atau entry-level talent di area Business Analyst, System Analyst, Product/Project Coordination, atau Digital Business.
- Dosen, pembimbing, dan rekan akademik yang ingin melihat proyek dan proses pembelajaran.
- Calon rekan kolaborasi, organisasi, komunitas, dan pelaku usaha.

## 4. Main user questions

Website harus menjawab pertanyaan berikut dengan cepat:

- Siapa Fadil?
- Apa fokus profesionalnya?
- Proyek apa yang pernah ia kerjakan?
- Apa peran dan kontribusi pribadinya di setiap proyek?
- Tools dan keterampilan apa yang pernah dipraktikkan?
- Apakah proyek tersebut selesai, berjalan, atau masih berupa rancangan?
- Bagaimana cara menghubunginya?

## 5. Product principles

1. **Clarity before decoration.** Informasi harus mudah dipahami sebelum menambah efek visual.
2. **Proof over claims.** Tampilkan bukti, proses, diagram, screenshot asli, dan kontribusi yang dapat dijelaskan.
3. **Motion with purpose.** Setiap animasi harus memberi feedback, membantu orientasi, atau memperkuat hierarki.
4. **Lightweight by design.** Hindari ketergantungan dan JavaScript yang tidak dibutuhkan.
5. **Honest project status.** Status, peran, hasil, dan teknologi harus sesuai kondisi sebenarnya.
6. **Responsive by default.** Desktop, tablet, dan mobile harus dirancang sejak awal.
7. **Easy to maintain.** Menambah proyek tidak boleh memerlukan pembuatan layout baru.

## 6. Sitemap and page responsibilities

### `/` — Home

Tujuan: memberi kesan pertama yang kuat dan memperkenalkan identitas utama.

Urutan bagian yang disarankan:

1. Compact navigation.
2. Hero: nama, positioning, tagline, CTA ke selected work dan about/contact.
3. Short introduction: ringkasan siapa Fadil.
4. Selected work: 3 proyek utama.
5. Capabilities: business/system analysis, project coordination, digital technology.
6. Working approach: understand → structure → design → collaborate → improve.
7. Experience snapshot: organisasi dan magang.
8. Contact CTA dan footer.

### `/work/` — Project index

Tujuan: menampilkan seluruh proyek dengan filter kategori yang mudah dipahami.

Kategori awal:
- System & Digital Projects.
- Business & Strategic Analysis.
- Technical Labs & Security.

Setiap kartu proyek menampilkan judul, kategori, status, ringkasan satu kalimat, tahun jika sudah dikonfirmasi, dan visual yang relevan.

### `/work/[slug]/` — Case study detail

Tujuan: menunjukkan kualitas cara berpikir, bukan sekadar gambar hasil akhir.

Template case study:
1. Project header: title, category, status, year (opsional), role.
2. Short overview.
3. Context and problem.
4. Objective.
5. My contribution — pisahkan kontribusi pribadi dari pekerjaan tim.
6. Process and decisions.
7. Deliverables / current state.
8. Tools and technologies — label used, explored, atau planned bila diperlukan.
9. Reflection and next steps.
10. Related projects.

Section boleh tidak ditampilkan bila datanya belum tersedia. Jangan mengisi bagian kosong dengan narasi generik.

### `/about/` — About

Tujuan: menampilkan cerita profesional dan konteks akademik.

Isi:
- Intro personal-professional.
- Education: S1 Sistem Informasi, Universitas PGRI Madiun.
- Areas of interest.
- Capabilities and learning areas.
- Working style: kolaboratif, adaptif, suka merapikan kebutuhan dan mengarahkan pekerjaan.
- Link ke experience dan selected work.

Jangan menambahkan GPA, semester terkini, atau tanggal yang dapat berubah tanpa konfirmasi.

### `/experience/` — Experience & leadership

Tujuan: menampilkan pengalaman di luar proyek akademik.

- Ketua Umum HMPS MASIF.
- MBKM Mandiri — Pandawa Digital Media / Lesgow Madiun.
- P2MW — BOXRUN.

Periode ditampilkan hanya setelah dikonfirmasi.

### Contact

Versi pertama dapat berupa section di Home dan About, bukan route terpisah.

- Email publik melalui `mailto:` setelah alamat dikonfirmasi.
- LinkedIn dan GitHub setelah URL dikonfirmasi.
- Tombol copy email hanya bila email final tersedia.
- Jangan menambahkan formulir kontak backend pada versi pertama.

## 7. Information architecture and content model

Gunakan Astro Content Collections untuk koleksi `projects` dengan schema yang memvalidasi field seperti:

- `title`
- `description`
- `category`
- `status`
- `year` (optional)
- `role`
- `featured`
- `coverImage` (optional)
- `technologies` (array dengan label kategori/tingkat penggunaan bila perlu)
- `links` (optional)
- `contributions` (array)
- `visibility` atau `draft` flag bila perlu

Konten detail ditulis di Markdown/MDX. Data profil, skills, dan experience disimpan di file terstruktur dalam `src/data/` atau koleksi yang sesuai.

## 8. Architecture decision

### Version 1

- Static-first website generated by Astro.
- TypeScript.
- Astro Content Collections + Markdown/MDX.
- Tailwind CSS dan custom CSS design tokens.
- Native browser APIs dan CSS untuk interaksi utama.
- No database.
- No custom admin dashboard.
- No user login or account system.
- No server-side application unless a real requirement appears.

### Why no database/admin panel yet?

Konten portofolio berubah sesekali dan dikelola oleh satu pemilik. Git-based content files memberikan struktur, version history, backup, dan proses pembaruan yang cukup. Admin panel dan database menambah permukaan keamanan, biaya pemeliharaan, dan kompleksitas yang belum sebanding dengan manfaatnya.

### Future extension path

Jika kebutuhan berubah, pertimbangkan headless CMS berbasis Git atau layanan CMS lain. Jangan membangun custom admin panel sebelum ada kebutuhan nyata, misalnya banyak editor, perubahan konten sangat sering, atau kebutuhan workflow publikasi.

## 9. Non-functional requirements

- Responsive layout dari mobile sampai desktop lebar.
- Semantic HTML dan aksesibilitas keyboard.
- `prefers-reduced-motion` dihormati.
- Kontras teks dan state focus memadai.
- Gambar teroptimasi dan memiliki alt text yang relevan.
- Hindari autoplay media bersuara.
- SEO dasar: title unik, meta description, canonical, Open Graph, sitemap, robots.
- Performance: minimalkan client JavaScript; ukur hasil build dan Core Web Vitals setelah deployment.
- Error states: 404 page yang konsisten dengan desain.
- Semua link eksternal jelas dan aman.

## 10. Success criteria

Versi pertama dianggap layak jika:

- Pengunjung memahami positioning Fadil dalam beberapa detik.
- Tiga proyek utama memiliki narasi yang kredibel dan kontribusi personal yang jelas.
- Navigasi dan project detail berfungsi di desktop serta mobile.
- Tidak ada konten placeholder atau tautan palsu yang tampil publik.
- Build berhasil tanpa error dan tidak ada error console kritis.
- Motion terasa halus tetapi tidak menghambat aksesibilitas atau performa.
- Penambahan proyek baru cukup melalui satu file konten dan aset terkait.

## 11. Constraints and unknowns

Belum tersedia di paket ini:
- Source code website lama.
- Foto profil/kegiatan asli.
- Screenshot produk dan diagram yang sudah disetujui untuk publik.
- Email, LinkedIn, GitHub URL final.
- Periode pasti pengalaman dan proyek.
- Domain dan hosting final.

Agent wajib menandai hal-hal ini sebagai TODO, bukan mengarangnya.
