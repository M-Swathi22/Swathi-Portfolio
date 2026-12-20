# Swathi M — Portfolio

React + Vite portfolio for Swathi M, Python Full Stack Developer.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Add your own files

| File | Purpose |
| --- | --- |
| `src/assets/images/profile.png` | Hero photo (initials show if missing) |
| `src/assets/images/projects/yourcampus.png` | Your Campus Edu screenshot |
| `src/assets/images/projects/medaac.png` | Medaac StudyAbroad screenshot |
| `src/assets/images/projects/django-project.png` | Django project screenshot |
| `src/assets/resume.pdf` | Resume used by the Resume / Download buttons |

## Edit content

All text lives in `src/data/`:

- `skills.js` — skills marquee and "Explore All Skills" panel
- `education.js` — internship, education and certificates
- `projects.js` — project cards (set `link` to show a "View Project" button)

## Deploy to GitHub Pages

In `vite.config.js`, set `base` to `'/<your-repo-name>/'`, then build and publish the `dist` folder.
