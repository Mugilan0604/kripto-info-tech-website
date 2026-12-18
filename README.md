# KRIPTO INFO TECH website

One-page marketing site built with Vite, React, TypeScript, Tailwind CSS v4, GSAP, Framer Motion and Lenis.

## Run

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Editing content

All copy, contact details, services, team and projects live in `src/data/content.ts`.

- Team photos: add `name` and `photo` to a member in `team`.
- Contact form: enquiries are sent through FormSubmit (`contact.formEndpoint`). The first submission emails an activation link to the business address; click it once.
- Portfolio projects are labelled demo / concept projects with sample data.

## Deploy

Build command `npm run build`, output folder `dist`. Both Vercel and Netlify pick this up from `vercel.json` / `netlify.toml`: import the GitHub repo and deploy.
