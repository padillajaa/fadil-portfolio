# Product Blueprint — Fadil Fradika Portfolio (Updated)

**Revision date:** 30 November 2026  
**Owner:** Fadillah Fradika Putra (public display name: Fadil Fradika)

## 1. Product vision

Build a personal professional portfolio that presents Fadil as an Information Systems student developing capabilities at the intersection of business, people, and technology. The portfolio should show how he understands needs, structures problems, contributes to digital solutions, coordinates people, and participates in academic and community initiatives.

This is not a CV dump and not a code-only developer portfolio. It should communicate a coherent professional direction supported by real projects, clear personal contributions, and evidence.

## 2. Positioning and identity

**Primary positioning:** Information Systems Student | Business & System Analysis | Digital Project Collaboration  
**Core identity:** Business × Systems × Technology  
**Approved hero headline:** “I connect business needs, people, and technology to shape thoughtful digital systems.”

**Supporting statement:** “I explore how people and organizations work, translate needs into structured requirements, and collaborate on practical digital solutions.”

Use “Fadil Fradika” as the primary display name. Use “Fadillah Fradika Putra” in formal academic references, author credits, metadata, and CV details where appropriate.

Do not position Fadil as a senior developer, expert consultant, or professional project manager. Present him as a developing Information Systems practitioner with experience across academic projects, student leadership, digital media, and hands-on technical learning.

## 3. Audience and questions

Primary audiences:
- Recruiters seeking interns or entry-level candidates in Business Analysis, System Analysis, IT Project Coordination, Product Operations, or Digital Business.
- Lecturers, academic collaborators, and peers.
- Potential collaborators, organizations, communities, and local businesses.

The site should quickly answer:
1. Who is Fadil?
2. What kind of problems and work does he focus on?
3. What projects, academic collaborations, and community activities has he contributed to?
4. What was his personal role versus the team's work?
5. What tools and methods has he actually practiced?
6. What is completed, ongoing, a prototype, an academic contribution, or an early experiment?
7. How can someone contact him?

## 4. Product principles

1. **Clarity before decoration.** The visual design should make information easier to understand.
2. **Evidence over claims.** Prefer real screenshots, diagrams, repository links, official event references, and explicit role descriptions.
3. **Honest contribution.** Separate individual work from team outcomes.
4. **Motion with purpose.** Animation should support orientation, hierarchy, or feedback.
5. **Status transparency.** Clearly distinguish completed, in-progress, prototype, academic collaboration, and early experiment.
6. **Accessible and responsive.** Design for keyboard, touch, reduced motion, and all viewport sizes.
7. **Low-maintenance content.** Add or update entries through Markdown/MDX and structured data; no admin panel or database in V1.
8. **Curated, not crowded.** The home page should highlight only the strongest work; supporting work belongs in the Work index or Experience page.

## 5. Information architecture and sitemap

Keep the top-level navigation compact:
- `/` — Home
- `/work/` — Work & Projects
- `/about/` — About
- `/experience/` — Experience, Leadership & Academic Contributions

Contact remains a clear home/about section and footer action, not a separate route in V1.

### `/` — Home

Recommended section order:
1. Hero: name, approved headline, concise supporting copy, primary CTA to Work, secondary CTA to About.
2. Brief introduction: a short personal-professional statement.
3. Selected Work: 3–4 entries maximum, selected for range and evidence.
4. Capabilities: Business & System Analysis; Digital Product Development; Project Coordination & Leadership; Technical & Creative Practice.
5. Experience snapshot: MASIF leadership, Pandawa Digital Media/Lesgow, and a small academic/community highlight.
6. Contact CTA and footer.

Do not turn the home page into a long CV. Use short summaries and link to detail pages.

### `/work/` — Work index

Use a small set of filters/categories:
- **Systems & Digital Products:** MASIF Information System; Monitoring Hasil Tani (including its associated academic-contribution context); Yuk Travel prototype.
- **Business & Strategic Analysis:** Desa Kwangsen analysis.
- **Academic Collaboration:** ICETECH 2026 program listing associated by owner confirmation with the Monitoring Hasil Tani application-development work. Treat this as an academic context for the same Monitoring Hasil Tani project, not as a separate project card.
- **Technical Practice & Security:** Linux & Security Practice Labs; WordPress Website Hardening.
- **Creative & Digital Media:** Irawan Gym promotional video and poster.

Each card should show title, category, truthful status, short summary, personal role, and a suitable real visual. Do not use invented product screenshots. Where real assets are unavailable, use a clearly labeled original schematic or typographic cover.

### `/work/[slug]/` — Case study

Use a shared template:
1. Title, category, status, year when verified, and personal role.
2. Context and problem.
3. Objective.
4. Scope and constraints.
5. Personal contribution (clearly separated from team work).
6. Process and key decisions.
7. Deliverables/current state.
8. Tools/methods with usage labels (used, practiced, explored, planned).
9. Evidence/gallery, only when assets are approved for publication.
10. Reflection and next steps.

Hide unavailable sections rather than filling them with generic copy. A short, accurate case study is better than an inflated one.

### `/about/` — About

Include:
- Personal-professional introduction.
- Education: S1 Sistem Informasi, Universitas PGRI Madiun (2024–present; confirm wording before launch).
- Interests: business analysis, system analysis, digital product development, project coordination, and digital business.
- Working style: collaborative, sociable, adaptable, enjoys organizing people/tasks/ideas.
- A concise learning philosophy: technology should respond to real people and organizational needs.
- Links to selected work and experience.

Do not publish GPA, phone number, home address, or other personal information unless explicitly approved. Avoid hard-coding semester number because it changes.

### `/experience/` — Experience, leadership & academic contributions

Organize into three editorial groups rather than a long chronological CV:
1. **Leadership & Community:** HMPS MASIF — Ketua Umum; Traditional Games Festival/community engagement activity.
2. **Professional & Organizational Experience:** MBKM Mandiri — Pandawa Digital Media / Lesgow Madiun; P2MW — BOXRUN as an initiative (latest status must be reconfirmed).
3. **Academic Collaboration:** ICETECH 2026 program listing associated with the Monitoring Hasil Tani application-development contribution. Show this as an academic-context note or evidence item within the Monitoring Hasil Tani case study, not as a second project or duplicated experience entry.

The festival is an activity under MASIF leadership/community engagement, not a separate employment role. The ICETECH 2026 listing should be described as an academic-collaboration/program reference attached to the single Monitoring Hasil Tani project, based on the owner's confirmation. The public rundown supports the exact listed academic title, author names, room, and date; the connection to the Monitoring Hasil Tani website is based on the owner's direct confirmation. Do not describe it as a published paper unless publication evidence is provided.

## 6. Homepage featured-work recommendation

Recommended order, subject to actual asset availability:
1. **MASIF Information System** — demonstrates requirements exploration, organizational business rules, module/workflow design, and cross-team coordination.
2. **Monitoring Hasil Tani** — demonstrates workflow analysis and application development in an agricultural reporting context.
3. **Desa Kwangsen Strategic & Value Chain Analysis** — demonstrates business and strategic analysis beyond software development.

The ICETECH 2026 academic listing belongs as supporting context within the Monitoring Hasil Tani entry, based on the owner's confirmation that the application-development contribution relates to the Monitoring Hasil Tani website. Do not create a separate Digital Forest Monitoring project card or count it as an additional project. If a fourth homepage card is needed for visual balance, select a supporting project only when its evidence and current status justify the space; otherwise feature three strong projects.

If the home layout only supports three cards gracefully, show the first three and provide a visible “View all work” link to the Work index. Do not compress the layout or overfill the home page just to show every item.

## 7. Experience and contribution architecture

The site should communicate four complementary dimensions:

- **Business & Systems:** needs analysis, workflow thinking, requirements exploration, business frameworks, and digital solution design.
- **Leadership & Collaboration:** student organization leadership, team coordination, community activity, and project alignment.
- **Digital & Technical Practice:** web technologies, Linux/security labs, website hardening, and application development contribution.
- **Creative & Communication:** video editing, promotional visual work, digital content, and media collaboration.

This is a narrative structure, not a claim of expert-level proficiency.

## 8. Content model and data architecture

Continue using Astro Content Collections/Content Layer with Markdown/MDX for work entries and structured TypeScript data for profile and experience.

Keep existing schema compatibility. Do not rename or break current fields without inspecting `src/content.config.ts` first. Extend only where necessary. Suggested optional fields:
- `kind`: project | academic-collaboration | technical-lab | creative-work
- `statusLabel`: explicit human-readable status
- `sourceLinks`: public evidence links
- `visibility`: featured | supporting | archive
- `contributionNote`: short explanation of individual contribution
- `evidenceNote`: what is verifiable and what remains unconfirmed

If schema changes are unnecessary, preserve the current schema and represent this information in Markdown body content.

## 9. Architecture decisions (V1)

- Astro static output.
- TypeScript.
- Astro Content Collections / Markdown / MDX.
- Custom CSS design tokens plus Tailwind CSS utilities.
- CSS/native browser motion where sufficient.
- GitHub for source/version control.
- Cloudflare Workers with Static Assets for hosting/deployment.
- No database, no custom admin panel, no authentication, and no SSR for the V1 portfolio.

## 10. Success criteria

- Visitors understand the Business × Systems × Technology positioning quickly.
- The home page features a coherent selection rather than every activity.
- Each work entry shows an accurate status and personal contribution.
- Academic/community experience is visible without making the site feel like a long CV.
- The ICETECH academic listing is connected to the Monitoring Hasil Tani case study as one project context, without duplicate project cards or double-counted experience.
- Evidence links and screenshots are real and approved.
- No fabricated metrics, publication status, awards, results, or technology usage.
- The site remains responsive, accessible, fast, and maintainable.

## 11. Open items before public launch

- Confirm exact period for HMPS MASIF and MBKM experience.
- Confirm latest status of MASIF, Monitoring Hasil Tani, and BOXRUN.
- Confirm whether the ICETECH work was presented, accepted, published, or only listed in the program; current public evidence supports the program listing and author names only.
- Add a more detailed description of Fadil's development contribution to the Monitoring Hasil Tani website (specific tasks, tools, and deliverables). The owner has confirmed that the application-development contribution associated with the ICETECH listing is the Monitoring Hasil Tani website project. Keep this as one project unless the owner later corrects the relationship.
- Confirm whether Irawan Gym video and poster may be publicly displayed and whether the business name/client attribution is approved.
- Confirm whether Yuk Travel should be shown as an academic/personal prototype and whether the live preview is still functional.
- Collect original screenshots, diagrams, poster image, and video link.
- Confirm public email, LinkedIn URL, and CV file before adding contact links.
- Confirm final display-name and education wording before launch.

---

## Public evidence references

- UNIPMA news, “Masif UNIPMA Edukasi Warga Lewat Praktik Permainan Tradisional, Upaya Nyata Lestarikan Budaya” (3 November 2026): https://unipma.ac.id/berita/1496/masif-unipma-edukasi-warga-lewat-praktik-permainan-tradisional-upaya-nyata-lestarikan-budaya
- ICETECH 2026 rundown (22 October 2026), including “Requirements Analysis for the Development of a Digital Forest Monitoring Application” and its listed authors: https://icetech.unipma.ac.id/index.php/icetech2026/index/pages/view/rundown
- GitHub repository `padillajaa/Myporto`, including the old portfolio files and Irawan Gym video/poster thumbnail assets: https://github.com/padillajaa/Myporto
- GitHub repository `padillajaa/pesantravel.github.io`, containing the Yuk Travel static HTML/CSS prototype: https://github.com/padillajaa/pesantravel.github.io

The owner confirms that the application-development contribution associated with the ICETECH 2026 listing is the development of the Monitoring Hasil Tani website. Keep this as one consolidated portfolio project; the ICETECH listing is academic context within that entry, not a separate Digital Forest Monitoring project. The owner also confirms the Irawan Gym video/poster and Yuk Travel prototype as his work. Public references corroborate the conference-program listing and repository artifacts; they do not independently establish the owner-confirmed project linkage, publication outcomes, project metrics, or implementation details beyond what is explicitly described above.
