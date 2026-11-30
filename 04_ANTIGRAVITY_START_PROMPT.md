# Initial Prompt for Google Antigravity

You are the lead frontend engineer and design implementation agent for a personal portfolio website called **Fadil Fradika — Business × Systems × Technology**.

Before writing code, read every project document in this workspace:
- `00_README_START_HERE.md`
- `01_PRODUCT_BLUEPRINT.md`
- `02_DESIGN_SYSTEM.md`
- `03_CONTENT_SPECIFICATION.md`
- `05_AGENT_RULES.md`

These documents define the owner’s identity, goals, content boundaries, design direction, and technical constraints. Treat them as the source of truth. If a detail is missing, use a clearly marked TODO or placeholder. Never invent personal facts, project results, screenshots, dates, URLs, client outcomes, or implemented features.

## Your first task: inspect and plan, not immediately generate everything

1. Inspect the current workspace and available Node/npm versions.
2. Check whether an existing project is present. Do not overwrite or delete files. If the folder contains an existing website, inspect it and report your findings before changing it. This workspace already contains Markdown planning documents; preserve them. If the Astro scaffold tool refuses to initialize in a non-empty directory, create a temporary clean scaffold directory and carefully merge the generated app files into the workspace without replacing these documents.
3. Review the latest stable Astro documentation and choose a version compatible with the installed Node version.
4. Propose a concise implementation plan with phases, dependencies, expected files, and risks.
5. Explain the chosen Astro content collection structure and how new projects will be added.
6. Do not introduce a database, authentication, or admin panel.
7. Wait for the owner to review the implementation plan before large multi-file changes.

## Product and design goal

Build a distinctive, premium, high-quality portfolio using the design direction **Quietly Futuristic Editorial**. It should feel like a sophisticated personal publication for someone who connects business needs, system thinking, and digital technology.

It must not look like a generic Bootstrap portfolio, generic AI-generated landing page, or SaaS template.

Prioritize:
- A striking but readable editorial hero.
- Strong typography and intentional asymmetric composition.
- A refined warm-neutral light theme with cobalt accent and a fully considered dark theme.
- Precise grid, spacing, hierarchy, and responsive layouts.
- Carefully art-directed project cards and case study pages.
- Subtle interface details: index labels, project metadata, status markers, process diagrams, fine rules, and contextual hover states.
- High-quality motion and micro-interactions with a clear purpose.
- Mobile-first interaction design, not merely a scaled desktop layout.

## Motion and UX expectations

Create a premium interaction system, not a pile of effects.

Consider:
- Staggered hero entrance.
- Subtle scroll-triggered reveals with robust fallback.
- Navigation state changes on scroll.
- Smooth and accessible page transitions using the current Astro/browser capabilities.
- Project image reveal and restrained hover feedback.
- A useful project filter interaction.
- Theme switching with a clear state and persistence if appropriate.
- A mobile navigation sheet with keyboard support and Escape handling.
- Optional swipe interaction only for a gallery/rail where it is discoverable and has button alternatives.

Do not:
- Hijack page scrolling.
- Hide the native pointer.
- make critical information hover-only.
- force horizontal scrolling for the main page.
- block browser back/forward behavior.
- add motion that causes nausea or slows reading.
- autoplay sound or video.
- ignore `prefers-reduced-motion`.

## Technology constraints

- Use Astro with TypeScript.
- Use Astro Content Collections with a schema for project entries.
- Use Markdown/MDX for long-form case studies.
- Use Tailwind CSS only if compatible with the chosen Astro version and useful; implement the visual identity with custom CSS variables and well-structured component styles.
- Prefer native CSS transitions and browser APIs first.
- Add a motion library only if a specific interaction cannot be implemented cleanly with native tools; explain why before adding a heavy dependency.
- Avoid React unless a real interactive component requires it. Do not turn the entire website into a client-rendered SPA.
- Keep client-side JavaScript minimal.
- Use semantic HTML, keyboard accessibility, meaningful alt text, and responsive image handling.
- Add standard SEO metadata and a custom 404 page.

## Initial route plan

- `/` — Home.
- `/work/` — Project index with filters.
- `/work/[slug]/` — Dynamic case study from content collection.
- `/about/` — About, education, interests, and capabilities.
- `/experience/` — Organization, internship, and initiative timeline.
- 404 page.

Contact can initially be a section in Home/About. Do not add a backend contact form.

## Content accuracy requirements

Use `03_CONTENT_SPECIFICATION.md` as the source. Important distinctions:
- MASIF is a collaborative system initiative; identify Fadil’s specific contribution and distinguish planned tools/modules from implemented work.
- Monitoring Hasil Tani includes a local Laravel development environment and a reporting/monitoring concept; do not claim WhatsApp or SIMLUH integration is live unless verified.
- Desa Kwangsen is a village-wide strategic analysis; the Value Chain scope is the whole village, not only one angkringan.
- KSI Linux/security work is academic lab practice, not professional penetration testing.
- WordPress hardening is a limited security configuration project, not a full audit/certification.
- MBKM/Pandawa, HMPS, and BOXRUN dates and latest status require owner confirmation.

## Expected first implementation phase after plan approval

After the owner approves your plan:
1. Create the Astro project with a compatible stable release.
2. Configure TypeScript and project scripts.
3. Add the project content collection schema.
4. Create the basic folder structure and sample content records marked clearly as draft where facts need confirmation.
5. Build the global design tokens and typography setup.
6. Build the shared layout, navigation, footer, and responsive page shell.
7. Implement the Home page first, then show it for visual review before building every case study.
8. Run the development server and production build; report commands and results.

## Visual quality and review loop

Do not claim the work looks polished without checking it in a browser. Use the browser/preview available in your environment, inspect at minimum:
- Desktop wide viewport.
- Laptop viewport.
- Tablet viewport.
- Mobile viewport.

Check spacing, line wrapping, sticky elements, menu behavior, image crops, page transitions, keyboard focus, reduced-motion behavior, and console/build errors.

When a phase is done, provide:
- Summary of what changed.
- Files created/modified.
- Dependencies added and why.
- Commands run and their results.
- Known limitations/TODOs.
- Screenshots or preview evidence where available.

Do not proceed into a major new phase until the owner has had a chance to review and correct the direction.
