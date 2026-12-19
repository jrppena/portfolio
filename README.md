# Joseph Ryan Peña — Portfolio

Personal developer portfolio with a dark, terminal-aesthetic design. Built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, and **TypeScript**.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS v4 |
| Language | TypeScript |
| Animations | Motion (Framer Motion) |
| Theming | next-themes (light / dark) |
| Icons | Lucide React |

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # serve the production build
npm run lint
```

## Project Structure

```
src/
├── app/                # App Router — layout, page, globals.css
├── components/
│   ├── layout/         # Navbar, Footer
│   ├── providers/      # next-themes ThemeProvider
│   └── ui/             # Button, Badge, Pill, BrowserFrame, ImageSlider, …
├── config/             # siteConfig, navItems, socialLinks
├── data/               # All content (typed) — edit here, not JSX
├── features/           # Section components: hero, about, featured, work, contact
├── hooks/              # use-active-section (scroll spy)
├── lib/                # cn() utility
└── types/              # Shared TypeScript interfaces
```

## Editing Content

All copy lives in `src/data/` and `src/config/` — you rarely need to touch JSX.

| What | File |
| --- | --- |
| Name, email, socials, CV link | `src/config/site.ts` |
| Hero stats + About copy | `src/data/profile.ts` |
| Skills grid | `src/data/skills.ts` |
| Work experience timeline | `src/data/experience.ts` |
| Education timeline | `src/data/education.ts` |
| Featured project (Eventrix) | `src/data/projects.ts` → `featuredProject` |
| Other projects | `src/data/projects.ts` → `otherProjects` |
| Recognition strip | `src/data/recognition.ts` |

## Assets

| File | Purpose |
| --- | --- |
| `public/cv.pdf` | Linked from every "CV" button |
| `public/images/portrait.jpg` | Hero portrait |
| `public/images/teach-os/` | TeachOS slider images (`1.png`, `2.png`, …) |
| `public/images/acadbridge/` | AcadBridge slider images |
| `public/images/flowture/` | Flowture slider images |

Styled placeholders render automatically for any missing image.

### Adding Images to a Slider

Drop numbered files (`1.png`, `2.png`, etc.) into the relevant folder under `public/images/`, then register the paths in `src/data/projects.ts`:

```ts
images: ["/images/teach-os/1.png", "/images/teach-os/2.png"],
```

## Theming

Light/dark toggle via `next-themes` (dark default, class strategy). Design tokens are CSS variables in `src/app/globals.css` — the `--accent` lime green and all surface/text colors flip under the `.dark` selector.
