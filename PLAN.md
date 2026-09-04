# Portfolio Revamp Plan

## 1. Goal

Replace the legacy CDN-rendered portfolio with a maintainable, fast, accessible, and responsive personal portfolio built with SvelteKit. The first release will be a statically prerendered single-page site that presents Rakibur Rahman's experience, selected work, technical skills, open-source activity, writing, and contact links.

The planning source is the external `Portfolio site planning` folder. Its design reference is `Portfolio.dc.html`; its implementation guidance is `sveltekit-notes.md`; its profile source is `github.md`; and its résumé source is `uploads/Rakibur_Rahman_Talukder_Frontend.pdf`.

## 2. Current State

- The original CDN/template entry point has been removed.
- Svelte 5, Vite 8, and `@sveltejs/vite-plugin-svelte` are installed.
- There is no application source, SvelteKit configuration, or working page yet.
- `img/` is retained from the old project.
- `img/pp.jpg` is the confirmed profile image and must be preserved.
- `node_modules/` and `dist/` are ignored by `.gitignore`.

## 3. Target Stack

- SvelteKit with TypeScript
- `@sveltejs/adapter-static` for prerendered output
- Svelte 5 components using the current project conventions
- Tabler Icons for interface icons via `@tabler/icons-svelte`
- Plain scoped CSS and a shared `src/app.css` token layer; avoid adding a utility framework unless the implementation demonstrates a clear need
- Static deployment compatible with GitHub Pages, Vercel, or Netlify

## 4. Target Structure

```text
src/
  app.css
  lib/
    components/
      Nav.svelte
      Hero.svelte
      Section.svelte
      RoleRow.svelte
      CaseCard.svelte
      SkillGroup.svelte
      Tag.svelte
      LinkCard.svelte
      Footer.svelte
    data/
      experience.ts
      work.ts
      skills.ts
      links.ts
  routes/
    +layout.svelte
    +page.svelte
static/
  images/
    portrait.jpg
  resume.pdf
  og-image.png
svelte.config.js
vite.config.ts
```

The page should be data-driven. Content changes belong in `src/lib/data/`; section components should receive structured data rather than duplicating portfolio copy in markup.

## 5. Content Model

### Identity and links

- Full name: Md. Rakibur Rahman Talukder
- Location: Dhaka, Bangladesh
- Role positioning: software engineer with a frontend focus
- Email: `md.rr.talukder@gmail.com`
- GitHub: `https://github.com/RakibRahman`
- LinkedIn: confirm the canonical URL before release
- Dev.to: `https://dev.to/rakibrahman`
- Codewars: `https://www.codewars.com/users/RakibRahman`
- Résumé: local `/resume.pdf`

### Experience

Represent roles as objects containing company, title, dates, location, description, and technology tags.

Initial entries from the design reference:

1. IdeaScale — Software Engineer — Feb 2024 to present — Dhaka
2. Prolific InfoTech — Front-end Developer — Dec 2021 to Jan 2024 — Dhaka

Experience copy and dates must be verified against the résumé before publishing.

### Selected work

Start with four case studies from the design reference:

1. IdeaScale Whiteboard: collaborative canvas, performance, bundle reduction, accessibility
2. Prolific Cloud: no-code website builder, configurable blocks, drag-and-drop state
3. Gift Your Town: e-commerce storefront migration to Next.js and REST integrations
4. Ticket management system: dashboards, charts, caching, and test coverage

Each case study should contain a title, context, contribution narrative, measurable outcomes when verified, technologies, and an optional external link. Avoid inventing metrics; mark unverified numbers for confirmation before launch.

### Skills

Group skills into:

- Frontend: TypeScript, JavaScript, React, Next.js, HTML, CSS, accessibility
- State and data: Redux Toolkit, Zustand, React Query, REST
- Backend: Kotlin/Micronaut, Node.js/Express, PostgreSQL, SQL, Go (learning)
- Styling, testing, and tools: Tailwind CSS, Sass, Chakra UI, Jest, RTL, Turborepo, Git, GitHub, GitLab, Claude Code, Codex

Only retain skills that are current and defensible. Order each group by strength and relevance.

### Open source and practice

Include concise link cards for Fincore, Codewars, and Dev.to writing. The old repository list should not be displayed as-is; select projects only after reviewing their current README, activity, and relevance.

## 6. Visual Direction

Use the design reference as the visual baseline:

- Warm off-white page background: `#f7f6f3`
- White surfaces for cards and contact panel
- Near-black primary text with a muted gray text ramp
- Blue accent: `#185fa5`
- Thin, subtle borders; restrained 6–12px corner radii
- Maximum content width of 1000px with 32px desktop padding
- Type scale from 11px to 44px, with hero scale used only in the hero
- Tabler outline icons, 15–17px in controls
- Short 0.12–0.18s transitions
- No gradients, blur, decorative blobs, or heavy shadows

All colors and repeated values should be CSS custom properties in `src/app.css`. Components must not contain hardcoded color values.

## 7. Page Composition

1. Sticky header with name mark, anchor navigation, and contact action.
2. Hero with availability status, name, positioning paragraph, portrait, email, GitHub, LinkedIn, and writing links.
3. Experience section with two-column role rows on desktop and stacked rows on mobile.
4. Selected work section with four case-study cards and outcome metrics.
5. Skills section with grouped tags.
6. Open-source and practice section with Fincore, Codewars, and Dev.to cards.
7. Contact call-to-action.
8. Footer with location, year, and external links.

Use section IDs `experience`, `work`, `skills`, and `open-source`. Enable smooth scrolling and account for the sticky header with `scroll-margin-top`.

## 8. Responsive and Accessibility Requirements

- At 1024px or less, case-study and open-source grids become one column and controls have at least 44px touch targets.
- At 768px or less, the hero becomes one column with the portrait above the text; navigation becomes a compact contact/menu treatment.
- At 480px or less, hero text reduces to 32px and container padding becomes 20px.
- Use semantic landmarks, one logical H1, ordered heading levels, visible focus states, sufficient color contrast, descriptive link labels, and meaningful image alt text.
- External links opened in new tabs must use `rel="noreferrer"`.
- Respect reduced-motion preferences for reveal and transition effects.

## 9. SEO and Delivery

- Set the title to `Md. Rakibur Rahman Talukder — Software engineer`.
- Add a concise meta description based on the final hero copy.
- Add canonical URL and Open Graph/Twitter metadata once the deployment URL is confirmed.
- Add a social preview image at `static/og-image.png`.
- Add `Person` JSON-LD with verified `sameAs` URLs.
- Configure static adapter output and a sitemap/robots strategy appropriate to the final host.
- Confirm GitHub Pages base-path behavior if deploying to a project repository rather than a user-root site.

## 10. Implementation Phases

### Phase 1: Framework foundation

- Install SvelteKit, TypeScript support, static adapter, and Tabler Icons.
- Replace the plain Vite setup with SvelteKit configuration.
- Add `src/routes/+layout.svelte`, `src/routes/+page.svelte`, and `src/app.css`.
- Add a minimal page shell and confirm the dev server and production build work.

### Phase 2: Content and assets

- Copy the confirmed profile image from `img/pp.jpg` into `static/images/portrait.jpg`.
- Copy the verified résumé into `static/resume.pdf`.
- Create typed data modules for identity, experience, work, skills, and links.
- Resolve the canonical LinkedIn URL and verify résumé dates, metrics, and project names.

### Phase 3: Components and page sections

- Build the navigation, hero, section heading, experience row, case-study card, skill group, link card, contact panel, and footer components.
- Compose the complete page from data.
- Add keyboard focus, external-link behavior, responsive layouts, and reduced-motion handling.

### Phase 4: Polish and verification

- Add metadata, JSON-LD, favicon, and social preview assets.
- Run type checking, production build, and accessibility checks.
- Test desktop and mobile layouts in a real browser.
- Check links, image loading, no-JavaScript readability, and static output.
- Review the final copy for accuracy and remove any unverified claims.

## 11. Validation Checklist

- `npm run dev` starts without errors.
- `npm run check` passes after SvelteKit tooling is added.
- `npm run build` produces static output successfully.
- No legacy CDN dependency or `mytemplate.xyz` reference remains.
- No old `app.js` or template JSON remains.
- Portrait and résumé load from local static paths.
- All four anchor links work and the sticky header does not cover section headings.
- Layout is usable at desktop, tablet, and narrow mobile widths.
- Keyboard navigation and focus states are visible.
- External and email links use the intended destinations.
- The final repository does not track `node_modules/` or generated build output.

## 12. Open Decisions Before Launch

- Confirm whether the public title should say “Software engineer” or “Frontend engineer”.
- Confirm the canonical LinkedIn URL; the old project and design reference differ.
- Verify all résumé facts and performance metrics before publishing.
- Decide whether Fincore is mature enough for a featured open-source card.
- Confirm the deployment host and whether a GitHub Pages base path is required.
- Decide whether dark mode is needed for the first release; it is optional in the design reference.
