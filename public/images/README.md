# Images

Drop your real assets here (the site renders styled placeholders until you do):

| File                  | Used in                          | Suggested size        |
| --------------------- | -------------------------------- | --------------------- |
| `portrait.jpg`        | Hero portrait card               | 800×1000 (4:5)        |
| `teachos.png`         | Featured case study hero         | 1200×900              |
| `acadbridge.png`      | Selected work card               | 1200×750 (16:10)      |
| `flowture.png`        | Selected work card               | 1200×750 (16:10)      |

Also place your CV at `public/resume.pdf` to wire up the Resume buttons.

To switch a placeholder to a real image, edit the relevant component (e.g.
`src/features/hero/components/hero.tsx`) and replace `<MediaPlaceholder ... />`
with a `next/image` `<Image>` using the path above.
