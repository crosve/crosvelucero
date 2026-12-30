# Crosve Lucero — Portfolio

Personal portfolio site for Crosve Lucero, an MS Computer Science student at NYU and software engineer based in NYC.

## Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS with custom "Night Line" tokens (dark-only)
- **Fonts**: Playfair Display, Inter, JetBrains Mono — self-hosted in `app/fonts/` via `next/font/local` (don't switch back to `next/font/google`: its build-time download made Vercel builds flaky)
- **Animations**: Framer Motion (`Reveal`, `Appear`, global `MotionProvider`)
- **Icons**: `react-icons` (Lucide set, `react-icons/lu`)

## Project structure

```
app/
  layout.tsx          # Root layout: fonts, metadata, MotionProvider
  page.tsx            # Home page: NavBar, sections in order, Footer
  icon.svg            # Favicon (Night Skyline logo)
  favicon.ico         # Legacy favicon (16/32/48)
  apple-icon.png      # iOS home-screen icon
  opengraph-image.png # Link-preview card (1200×630) + .alt.txt; twitter-image.* is the same
lib/
  site.ts             # Name, email, GitHub/LinkedIn URLs, SEO copy, siteUrl() for metadataBase
components/
  NavBar.tsx          # Sticky header: logo, name, in-page links
  HeroSection.tsx     # Name, intro, CTAs, "Field notes" card
  AboutSection.tsx    # Bio, motto, grouped skills
  MyExperiences.tsx   # "The route so far" — experience/education as a subway line
  ProjectsSection.tsx # Featured project cards + screenshot grid
  ContactSection.tsx  # "Let's grab a coffee" CTA
  Footer.tsx          # Logo, tagline, copyright
  SectionHeading.tsx  # Numbered stop + section title ("station arrival" animation)
  RouteTrack.tsx      # Animated subway line + stop marker for each route stop
  CompoundingCounter.tsx # 1.01ⁿ count-up under the About quote
  NightSky.tsx        # Twinkling stars behind the hero
  Tags.tsx            # SkillChips / TechTags
  Logo.tsx            # Night Skyline SVG mark
  Appear.tsx          # Fade-up wrapper for cards/images
  PageTransition.tsx  # Reveal — fade-up wrapper for text blocks
  MotionProvider.tsx  # MotionConfig reducedMotion="user"
styles/
  globals.css         # Tailwind layers, base styles, .container-page, logo/star keyframes
public/               # Project screenshots (only ones referenced in ProjectsSection)
```

## Key conventions

- **Sections** are identified by `id` attributes (`home`, `about`, `route`, `projects`, `contact`) — NavBar links point at these ids. Don't rename them.
- **Colors**: use the Tailwind tokens (`ink`, `surface`, `line`, `cream`, `muted`, `subtle`, `accent`, …). The accent is cream (`#EEE7DA`); change the `accent` token to recolor CTAs and markers site-wide.
- **Section headings**: use `<SectionHeading number={n} label="…" title="…" />`.
- **Animations**: wrap content in `<Reveal>` or `<Appear>` — don't add raw Framer Motion inline, and don't branch on `useReducedMotion()` in components (causes hydration mismatches).
- **Content data** lives as plain arrays at the top of each section: `skillGroups` (About), `stops` (MyExperiences), `lead` / `featured` / `projects` (Projects), `fieldNotes` (Hero). Contact details and links live in `lib/site.ts`.
- **Link previews**: `metadataBase` comes from `siteUrl()` — set `NEXT_PUBLIC_SITE_URL` for a custom domain; on Vercel it falls back to the production domain automatically. If the hero content changes, regenerate `app/opengraph-image.png` / `twitter-image.png` to match.
- All components are co-located in `components/` — no subdirectories.

## Development

```bash
npm run dev    # start dev server at localhost:3000
npm run build  # production build
npm run lint   # ESLint
```

## Design language

See `.claude/skills/design.md` for the full visual system and how to make UI updates consistently.
