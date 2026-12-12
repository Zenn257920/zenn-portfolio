# Kaung Htet Zan Thar — Portfolio

Personal portfolio of **Kaung Htet Zan Thar**, a frontend developer based in
Yangon, Myanmar. The site presents his experience, skills, featured
projects, and services — with all content served live from a database
rather than hard-coded into the pages.

**Live:** [kaunghtetzanthar.com](https://kaunghtetzanthar.com)

## Highlights

- **Database-driven content** — profile, skills, experience, projects,
  services, education, and socials are stored in Neon Postgres and rendered
  from the database, so updating the site means updating rows, not code
- **CV download** — the real CV PDF is served from the database through
  `/api/cv`, alongside the profile photo at `/api/photo`
- **Motion-rich interface** — scroll-triggered reveals, staggered
  entrances, spring hover states, an animated services accordion, scroll-spy
  navigation, and a scroll progress bar, all built with Framer Motion
- **Light and dark themes** with a warm, dotted-canvas design system
- **SEO-ready** — sitemap, search-engine verification, and a custom domain

## Sections

- **Hero** — introduction with a hanging ID-badge visual
- **About** — bento-style summary of background and focus
- **Featured Works** — production projects, including the AMI life
  insurance Core Insurance System and its Customer Care Admin Panel
- **Stacks & Experience** — skills grouped by category, with a work timeline
- **Services** — Frontend Development, Responsive UI, API Integration,
  Forms & State, and Reusable Components
- **Hire Me** — contact closing section

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router) + React + TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Database | Neon Postgres (serverless) |
| Hosting | Vercel, custom domain via Cloudflare DNS |

## Content Model

Content lives in Neon Postgres across seven tables:

| Table | Contents |
| --- | --- |
| `profile` | Name, title, location, email, phone, bio, CV PDF, photo |
| `skills` | Skills grouped by category |
| `experience` | Roles at Innovix Solutions |
| `projects` | Featured work with descriptions and links |
| `services` | Service offerings |
| `education` | B.C.Sc., University of Computer Studies, Magway |
| `socials` | Email and GitHub links |

## Getting Started

```bash
npm install
# create .env.local with DATABASE_URL (Neon Postgres connection string)
npm run db:seed     # seed the content tables
npm run dev         # http://localhost:3000
```

### Environment variables

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon Postgres connection string |

Never commit real values — `.env.local` is gitignored.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | Lint the codebase |
| `npm run db:seed` | Seed the content tables |
