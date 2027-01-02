# Design Skill — "Night Line" Visual System

Use this whenever making a UI change to the portfolio: new sections, component updates, layout tweaks, or visual polish. It documents the design language so updates stay consistent.

Mockups live on the "Portfolio dark redesign" design canvas (Homepage, Accent colors, Logos, Animations pages).

---

## Aesthetic direction

A dark, editorial single-page site with a New York subway theme. Warm near-black background, cream ink, **no color accent** ("Bone & Ink"). Personality comes from a few deliberate motifs, not decoration:

- **Route stops**: sections are numbered stops (1 About, 2 Experience, 3 Projects, 4 Contact); the experience timeline is drawn as a subway line.
- **Field notes**: a slightly tilted card with notebook ruling in the hero (a nod to the old notebook site).
- **The motto**: "One percent better, every day" shown as `1.01³⁶⁵ ≈ 37.8`.
- **Night Skyline logo**: crescent-moon C + skyscraper L (`components/Logo.tsx`).

Keep it simple: one accent, generous spacing, hairline borders, no gradients or glows.

---

## Color tokens (`tailwind.config.ts`)

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0F0E0C` | Page background |
| `ink-alt` | `#131210` | Alternate section background (Route, Contact, Footer) |
| `surface` | `#171512` | Cards (featured projects, field notes) |
| `raised` | `#1E1B17` | Skill chips, image placeholders |
| `rule` | `#221F1A` | Notebook ruling lines |
| `line` | `#2E2A24` | Borders, dividers |
| `line-strong` | `#3A352D` | Secondary button border |
| `cream` | `#EEE7DA` | Primary text, headings (15.7:1) |
| `cream-soft` | `#D9D1C3` | Skill chip text |
| `muted` | `#B3AA9B` | Body copy (8.4:1) |
| `subtle` | `#8A8274` | Labels, dates, meta (5.1:1 — smallest allowed text color) |
| `faint` | `#5E574B` | Decorative bullets only — **never for text** |
| `accent` | `#EEE7DA` | CTAs, stop markers, badges, company names |

`accent` currently equals `cream` on purpose. To recolor the site's accent, change only the `accent` token; every CTA, stop marker, badge and accented word follows. Any new accent must keep ≥ 4.5:1 against `ink` and with `ink` text on top.

---

## Typography (self-hosted in `app/fonts/`, loaded with `next/font/local` in `app/layout.tsx`)

The font files are latin variable subsets from Google Fonts (SIL OFL 1.1; licenses alongside). To add a weight outside 400–700 (500–700 for Playfair), download a new file — don't reintroduce `next/font/google`.

| Class | Font | Use |
|---|---|---|
| `font-display` | Playfair Display 500–700 (+ italic) | Name, section titles, project names, company names (italic) |
| `font-sans` (default) | Inter | Body copy, roles, buttons |
| `font-mono` | JetBrains Mono 400–700 | Nav links, labels, dates, tags, footer |

Patterns:
- **Section title**: use `<SectionHeading number label title />` — mono label with a numbered accent circle + Playfair `h2` at `clamp(36px,4.5vw,52px)`.
- **Body**: `text-[17px] leading-[1.7] text-muted` (16px in dense lists).
- **Labels / meta**: `font-mono text-xs uppercase tracking-[0.08em] text-subtle`.
- **Company / org names**: `font-display italic text-lg text-accent`.

---

## Layout

- Single scrolling page, sections in this order: `home` → `about` → `route` → `projects` → `contact`, then the footer.
- Section ids are nav targets (`NAV_ITEMS` in `components/NavBar.tsx`). Don't rename them.
- Wrap section content in `.container-page` (max 1200px, fluid side padding).
- Sections are separated by a `border-t border-line`; alternate backgrounds `ink` / `ink-alt`.
- Vertical rhythm: `py-24 md:py-28` per section.
- Columns use `flex flex-wrap` with flex-basis (e.g. `flex-[1_1_480px]`) or CSS grid, so they stack on phones without extra breakpoints.

---

## Components

| Component | Purpose |
|---|---|
| `Logo` | Night Skyline mark. Paints with `currentColor`; pass `title` only when it's not next to the visible name. |
| `SectionHeading` | Numbered stop + section title. `titleClassName` overrides size (Contact uses a larger one). |
| `SkillChips` / `TechTags` (`Tags.tsx`) | Rounded skill chips (About) vs. small mono tags (Route, Projects). |
| `Reveal` (`PageTransition.tsx`) | Fade-up on scroll for text blocks. |
| `Appear` | Slightly larger fade-up for cards/images. |
| `MotionProvider` | Global `MotionConfig reducedMotion="user"`. Already in the layout. |

**Buttons**
- Primary: `min-h-[48px] rounded-md bg-accent px-6 text-[15px] font-semibold text-ink hover:opacity-90`
- Secondary: `min-h-[48px] rounded-md border border-line-strong px-6 text-[15px] font-medium text-cream hover:border-subtle`

**Icons**: Lucide via `react-icons/lu` (`LuGithub`, `LuLinkedin`, `LuMail`, `LuArrowUpRight`). Icon-only links need `aria-label`; icons get `aria-hidden`.

---

## Editing content

- **Skills**: `skillGroups` at the top of `components/AboutSection.tsx`.
- **Experience / education**: `stops` at the top of `components/MyExperiences.tsx`, newest first. `kind` is `upcoming` (dashed, "Incoming"), `current` ("You are here"), `work` (filled) or `school` (hollow). Line segments touching an upcoming stop are drawn dashed automatically.
- **Projects** (`components/ProjectsSection.tsx`): `lead` (full-width card with a highlights column — currently Riptide), `featured` (two text cards), and `projects` (2-column screenshot grid; images in `/public`, 16:10 crop from the top). Delete a project's image from `/public` when you remove the project.
- **Contact details / links**: `lib/site.ts` (email, GitHub, LinkedIn) — used by the hero, contact section and metadata.
- **Field notes**: `fieldNotes` in `components/HeroSection.tsx` — keep values to one short line.
- **Favicon / app icons**: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` are all the Night Skyline mark; regenerate them together if the logo changes.
- **Link preview**: `app/opengraph-image.png` and `app/twitter-image.png` (1200×630, with `.alt.txt`) show the name, NYU line and route. Regenerate both if the hero copy or roles change.

---

## Animation

The site uses six chosen motions (demos on the canvas "Animations" page). Hover lift/zoom micro-interactions were deliberately **not** chosen — keep hovers to simple color/opacity transitions.

| Motion | Where | Implementation |
|---|---|---|
| Masked name reveal | Hero `h1`, on load | `NameLine` in `HeroSection.tsx` — each line slides up from an overflow-hidden mask; the period pops in last |
| Logo lights on | Nav logo, on load | `<Logo animated />` — CSS classes `logo-moon` / `logo-building` / `logo-light` in `globals.css` |
| Night sky | Hero background | `NightSky.tsx` — fixed star positions kept off the text; only edge stars on phones |
| Station arrival | Every `SectionHeading` | Number circle fills, label slides in, title rises (on scroll) |
| Route draws in | `RouteTrack.tsx` | Per stop: line draws down, stop pops, line continues (on scroll) |
| Compounding counter | About quote | `CompoundingCounter.tsx` — 1.01ⁿ counts 0 → 365 once; final value on the server |

Rules:
- For anything else, use `<Reveal>` / `<Appear>`; don't add raw Framer Motion to sections.
- Don't wrap a `SectionHeading` inside a `<Reveal>` — it animates itself.
- Motion is subtle: 12–24px moves, 0.35–0.9s, `once: true`, stagger ≤ 0.15s per step.
- Reduced motion: Framer animations are handled globally by `MotionProvider` (transforms skipped). CSS animations need their own `@media (prefers-reduced-motion: reduce)` rule. JS-driven motion (the counter) must check `useReducedMotion()` and show the final state.
- Never render different markup on server vs client based on `useReducedMotion()` — hydration leaves content stuck invisible.
- When animating scale on an element that's centered with `-translate-x-1/2`, animate an inner element instead (Framer's transform replaces Tailwind's).

---

## Accessibility checklist

- Text contrast ≥ 4.5:1 (`subtle` is the floor; never use `faint` for text).
- Touch targets ≥ 44px (`min-h-[44px]` on text links, 48px buttons).
- Visible focus ring is global (`:focus-visible` in `styles/globals.css`) — don't remove outlines.
- Real `<a>` / `<button>` elements only; decorative SVG and route markers are `aria-hidden`.

---

## What NOT to do

- No second accent color, gradients, glows or glassmorphism.
- No light mode — the site is dark-only (`colorScheme: "dark"`).
- No emoji as icons.
- Don't hard-code hex values in components; use the tokens (exceptions: inline `style` values and `viewport.themeColor`, which can't read `theme()` — comment the token name).
- Don't rename section ids or split components into subdirectories (`components/` stays flat).
