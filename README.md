# Nurul Ain Farhana — Portfolio

**Live site:** https://ainfarhana-portfolio.vercel.app/

Personal portfolio website for a Software Engineering undergraduate at Universiti Sains Malaysia (USM), built for Software Development and Data Analytics internship applications.

**Stack:** React 18 · Vite · React Router · plain CSS (CSS variables) · Lucide React icons · deployed on Vercel

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

## Updating content

All text lives in [`src/data/portfolio.js`](src/data/portfolio.js): profile, skills, projects, experience, leadership and awards. Edit that file rather than the components.

### Adding project screenshots

1. Put the image in `public/projects/<project-slug>/`, e.g. `public/projects/barethrift/home.png`.
   Slugs: `asibily`, `ecommerce-db`, `barethrift`, `nextgen-it`, `rentify`.
2. In `src/data/portfolio.js`, add it to that project's `images` array:

   ```js
   images: [
     { src: '/projects/barethrift/home.png', alt: 'BareThrift homepage with product listings', caption: 'Homepage' },
   ],
   ```

The first image becomes the project card thumbnail. Use WebP or compressed PNG/JPG, ideally under ~300 KB and about 1280 px wide.

### Adding project links

Set `links.github` and/or `links.demo` on a project. Leave them as `null` to hide the buttons.

### Resume

The Download Resume button serves `public/resume/NurulAinFarhana_Resume.pdf`. Replace that file to update it.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output `dist`). Click **Deploy**.

`vercel.json` makes direct links to project pages (e.g. `/projects/asibily`) work after deployment.

## Project structure

```
public/          favicon, social preview, resume PDF, project screenshots
src/
  components/    Navbar, Button, SectionHeading, ProjectCard, SkillGroup, TimelineItem, Footer …
  sections/      Hero, About, Skills, Projects, Experience, Leadership, Achievements, Contact
  pages/         Home, ProjectDetail, NotFound
  data/          portfolio.js (all content)
  styles/        variables.css, global.css
```
