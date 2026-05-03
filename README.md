# Fried Software

A small software lab site for [friedsoftware.com](https://friedsoftware.com). Built as a structured project index rather than a portfolio template.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- No UI component library — all custom components

---

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Adding a new project

All projects live in **`data/projects.ts`**. To add one:

1. Add a new entry to the `projects` array with the `Project` shape:

```ts
{
  slug: "my-project",          // used in URL: /projects/my-project
  name: "My Project",
  status: "building",          // shipped | building | complete | prototype | shop | learning
  type: "web app",
  description: "One sentence.",
  stack: ["Next.js", "TypeScript"],
  links: {
    github: "https://github.com/...",
  },
  preview: {
    video: "/projects/my-project/preview.mp4",
  },
  phase: "alpha",
  updatedAt: "2025-04-01",
  detail: {
    overview: "...",
    whyBuilt: "...",
    technicalHighlights: ["...", "..."],
    hardestProblem: "...",
    learned: "...",
  },
}
```

2. The project appears automatically in:
   - The homepage `StatBar` (counts update from data)
   - The `ProjectIndex` table
   - The route `/projects/[slug]`

---

## Preview media

Place preview files in `public/projects/<slug>/`:

```
public/
  projects/
    my-project/
      preview.mp4     ← used in hover preview and detail page (preferred over GIF)
      preview.webm    ← optional: provide both for browser compatibility
      preview.png     ← optional: used as video poster frame
```

**Format guidance:**
- Prefer `.mp4` (H.264) for broad compatibility
- Keep clips short (5–15 sec looping) and compressed
- Target under 2MB per preview for page performance
- Use `ffmpeg` to convert GIFs: `ffmpeg -i input.gif -movflags faststart -pix_fmt yuv420p output.mp4`

---

## File structure

```
app/
  layout.tsx              Root layout, fonts, metadata
  page.tsx                Homepage (hero, statbar, section grid, project index)
  globals.css             Design tokens, reset, focus styles
  projects/
    [slug]/
      page.tsx            Project detail page (rendered from data)

components/
  Header.tsx              Sticky nav with wordmark
  Footer.tsx              Simple copyright footer
  StatBar.tsx             Derived project count metrics
  SectionCard.tsx         Directory-style category block
  ProjectIndex.tsx        Table container with hover state management
  ProjectRow.tsx          Single project row (name, badge, description, stack)
  ProjectPreview.tsx      Looping video preview panel (desktop hover)
  StatusBadge.tsx         Color-coded status chip
  DemoFrame.tsx           Video/image frame for detail pages

data/
  projects.ts             Single source of truth for all project data
```

---

## Design system

Colors and font tokens are in `tailwind.config.ts`. The palette is:

| Token | Value | Use |
|---|---|---|
| `bg` | `#0A0C0F` | Page background |
| `surface` | `#0D1117` | Cards, table bg |
| `surface-raised` | `#161B22` | Hover states, table header |
| `border` | `#21262D` | All borders |
| `text-primary` | `#E6EDF3` | Headings, names |
| `text-secondary` | `#8B949E` | Body, descriptions |
| `text-muted` | `#484F58` | Labels, metadata |
| `accent` | `#3FB950` | Links, active states |

Fonts: **JetBrains Mono** for code/labels, **IBM Plex Sans** for body text.
