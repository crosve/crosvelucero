// Single source for identity, links and SEO copy used across the site.

export const SITE = {
  name: "Crosve Lucero",
  title: "Crosve Lucero — MS Computer Science @ NYU",
  description:
    "Grad student at NYU building distributed systems and AI-powered tooling in New York City.",
  email: "crosvelucero@gmail.com",
  github: "https://github.com/crosve",
  linkedin: "https://www.linkedin.com/in/crosve-lucero-04a057274/",
} as const;

/**
 * Absolute base URL for metadata (link previews need absolute image URLs).
 * Set NEXT_PUBLIC_SITE_URL to the custom domain if you have one; otherwise Vercel's
 * production domain (or the deployment URL) is used automatically.
 */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return new URL(`https://${production}`);
  const deployment = process.env.VERCEL_URL;
  if (deployment) return new URL(`https://${deployment}`);
  return new URL("http://localhost:3000");
}
