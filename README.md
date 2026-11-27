# Vasadi Sivaparvathi — Portfolio

A responsive React and Vite portfolio with editable content for projects, skills, education, achievements, and contact profiles. It uses a navy and purple design system with a saved dark/light theme preference.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local URL in the terminal, usually `http://localhost:5173`.

## Build and preview

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

Run the automated checks with:

```bash
npm test
```

## Update portfolio content

- `src/data/portfolio.js`: name, title, introduction, resume path, skills, and education.
- `src/data/projects.js`: the seven public repositories on the linked GitHub profile, their descriptions, technology tags, image imports, repository URLs, and demo URLs. Add future repositories as more objects in this array. GitHub forked repositories are labeled in the project cards.
- `src/data/achievements.js`: organizations, experiences, dates, certificate paths/URLs, and official organization links. Add more objects to an organization's `items` array for additional certificates.
- `src/data/profile.js`: GitHub, LinkedIn, CareerEzi, Infosys, and email links.
- `src/assets/`: local SVG artwork and other imported assets. Replace placeholder illustrations with your real photo or certificate images when available.

Replace values such as `GITHUB_PROFILE_URL`, `PROJECT_GITHUB_URL`, and `OFFICIAL_WEBSITE_OR_PROFILE_URL` with real HTTPS URLs. Buttons with placeholder values remain inactive. For local resume or certificate files, put the file in `public/` and use a root-relative path such as `/resume.pdf` or `/certificates/course-name.pdf`. For certificate images set `certificate.type` to `image`; for PDFs set it to `pdf`.

The contact form validates its fields in the browser only. It does not send or store messages. Connect a trusted form or email service before describing it as a message-sending form.

## GitHub repository setup

1. Create an empty repository in GitHub, or use `gh repo create` if GitHub CLI is installed and authenticated.
2. From this project folder, initialize and push the project (replace the remote with your repository URL):

   ```bash
   git init
   git add .
   git commit -m "Build portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. Add the repository URL to `src/data/projects.js` and the matching public profile URL to `src/data/profile.js`.

## Deploy to Vercel

1. Push the project to GitHub and import that repository in Vercel, or run `npx vercel` from the project folder.
2. Use the Vite defaults: build command `npm run build`, output directory `dist`.
3. Deploy. `vercel.json` includes the Vite build settings and SPA fallback.

## Deploy to Netlify

1. Push the project to GitHub and choose **Add new site → Import an existing project** in Netlify.
2. Set build command to `npm run build` and publish directory to `dist`.
3. Deploy. `public/_redirects` provides the SPA fallback.

No environment variables or backend services are required for the current portfolio. Profile, repository, demo, resume, and certificate placeholders must be replaced before their links become active.
