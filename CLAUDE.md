# Portfolio Site — CLAUDE.md

## Project Overview

Personal portfolio site for 山田 太郎 (Taro Yamada), a full-stack engineer.
Built with Next.js App Router, TypeScript, and Tailwind CSS.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Linting | ESLint (eslint-config-next) |
| Runtime | Node.js 18+ |

## Directory Structure

```
my-portfolio/
├── app/
│   ├── layout.tsx          # Root layout — imports Header, Footer
│   ├── page.tsx            # / (Home / Hero page)
│   ├── globals.css         # Global CSS + Tailwind import
│   ├── about/
│   │   └── page.tsx        # /about — bio, skills, timeline
│   └── contact/
│       └── page.tsx        # /contact — contact form
├── components/
│   ├── Header.tsx          # Sticky nav with mobile hamburger
│   └── Footer.tsx          # Copyright footer
├── public/                 # Static assets
├── CLAUDE.md               # This file
├── package.json
├── tsconfig.json
└── next.config.ts
```

## Dev Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Page Structure

### `/` — Home
Hero section with name, title, tagline, and CTA buttons leading to About and Contact.
Below the hero: a 3-column card section showcasing competency areas.

### `/about` — About
- Profile photo placeholder (avatar emoji)
- Bio paragraphs
- Skills grid grouped by category (Frontend / Backend / Infra)
- Work experience timeline

### `/contact` — Contact
- Contact form: name, email, message fields
- Client-side submission placeholder (replace with actual API/service)
- Shows success state after submit
- Alternate contact email link

## Design Tokens

| Token | Value |
|-------|-------|
| Background | `#ffffff` |
| Text (dark) | `#111827` (gray-900) |
| Accent | `#6366f1` (indigo-500/600) |
| Font | Inter (Google Fonts) |

## Notes

- The contact form currently uses a client-side fake submit. Wire it up to an API route or a service like Resend / Formspree in production.
- Profile photo in `/about` is a placeholder emoji div — replace with a real `<Image>` component.
- Content strings (name, bio, email) are all placeholders and should be updated before deploying.
