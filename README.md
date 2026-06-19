# Shivansh Bhardwaj — Developer Portfolio

A fast, accessible, recruiter-focused portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

Positioned for **Web Developer / Frontend / Backend / Software Engineer** roles.

## Tech stack

- **Next.js 14** — App Router, server components, file-based metadata
- **TypeScript** — strict mode
- **Tailwind CSS** — dark-mode-first design system via CSS variables
- **Framer Motion** — subtle, reduced-motion-aware scroll reveals
- **Lucide React** — lightweight icons

## Features

- Dark-mode-first, mobile-first responsive layout
- SEO: metadata, Open Graph + Twitter cards, JSON-LD `Person` structured data, dynamic OG image, `sitemap.xml`, `robots.txt`
- Accessibility: skip link, semantic landmarks, focus-visible rings, `prefers-reduced-motion` support, labelled icon links
- Performance: `next/font` self-hosted Google Fonts, zero heavy images, minimal JS

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## Customization

All content lives in [`src/lib/data.ts`](src/lib/data.ts) — edit that single file to update copy, projects, skills, and links.

### Before going live — replace these placeholders

The source resume did not include some URLs. Update them in `src/lib/data.ts`:

| Field | What to set |
| --- | --- |
| `site.url` | Your deployed domain (used for canonical, sitemap, OG) |
| `site.linkedin` | Your real LinkedIn profile URL |
| `projects[].repo` / `projects[].demo` | Real GitHub repo / live demo links |
| `certifications[].url` | Credential "Verify" links (optional) |

The resume PDF is served from [`public/Resume_Shivansh.pdf`](public/Resume_Shivansh.pdf) — replace it to update the download.

## Deploy to Vercel (free)

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no configuration needed. Click **Deploy**.
4. After the first deploy, set `site.url` in `src/lib/data.ts` to your Vercel domain and redeploy so SEO/OG URLs are correct.

No environment variables are required.

## License

Personal portfolio — content © Shivansh Bhardwaj.
