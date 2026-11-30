# Agent Rules — Portfolio Workspace

These rules apply to every AI coding agent working in this repository.

## 1. Source of truth

Read the project documents before making product, visual, or content decisions. If these documents conflict with an assumption, follow the documents or ask for a decision. Do not silently invent missing information.

## 2. Protect the workspace

- Never delete, overwrite, or mass-reformat existing files without explaining the impact.
- Inspect before modifying.
- Keep changes focused and reversible.
- Do not run destructive shell commands.
- Do not add secrets, tokens, private contact details, or environment files to Git.

## 3. No fabrication

Never invent:
- Dates, durations, project status, number of users, performance metrics, revenue, impact, or awards.
- Personal contact links or social accounts.
- Screenshots, product UI, client logos, or project outcomes.
- Technologies that were only planned or explored as if they were implemented.
- Personal titles or seniority beyond the owner’s actual role.

When information is missing, write `TODO: owner confirmation required` in documentation or keep the section unpublished.

## 4. Design consistency

- Follow `02_DESIGN_SYSTEM.md`.
- Do not use a generic portfolio template.
- Avoid arbitrary gradients, glows, glassmorphism, excessive rounded cards, and decorative 3D objects.
- Every visual element must support hierarchy, identity, navigation, or understanding.
- Maintain consistent tokens for color, type, spacing, and motion.

## 5. Motion safety

- Respect `prefers-reduced-motion`.
- Keep a non-animated fallback for critical content.
- Do not hijack scroll, hide cursor, or make content hover-only.
- Maintain keyboard and touch alternatives.
- Avoid heavy animation libraries unless justified.

## 6. Engineering quality

- Use TypeScript types and Astro content schemas.
- Keep components reusable but not excessively abstract.
- Keep client JavaScript minimal.
- Prefer semantic HTML and accessible controls.
- Ensure all routes have meaningful titles and descriptions.
- Optimize images and avoid layout shifts.
- Run lint/type checks if configured, and always run a production build before declaring a phase complete.

## 7. Working protocol

For every substantial task:
1. Inspect relevant files.
2. Explain the intended change briefly.
3. Provide a plan for multi-file changes.
4. Implement in a focused phase.
5. Run checks and inspect the UI.
6. Summarize changes, tests, risks, and next step.

Do not make large design decisions silently. The owner is the product owner and makes final decisions.
