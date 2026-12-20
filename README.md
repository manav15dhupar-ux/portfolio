# Manav Dhupar — Personal Portfolio

An editorial, magazine-inspired portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scrolling. Colored strictly with **Sanzo Wada's Combination 296** (`#f5ecc2`, `#34454c`, `#71502f`, `#d8a37b`).

## 1. Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To verify the production build locally:

```bash
npm run build
npm run preview
```

## 2. Adding Your Photo & Resume

Drop your files into `public/` using these exact names (no code changes needed):

- **Portrait photo:** `public/manav.jpg` (a clean 4:5 portrait crops best; until added, a graceful `MD` monogram placeholder displays).
- **Resume PDF:** `public/Manav_Dhupar_Resume.pdf` (linked by every **Download Resume** button and the `MENU` overlay).

## 3. Adding or Editing Content

All site content lives in `src/data/` — no admin panel or hardcoded component copy:

- `src/data/profile.js` — name, tagline, bio, email, LinkedIn, GitHub, education, and nav links
- `src/data/skills.js` — skills grouped under **ML**, **MLOps**, and **Tools** (also drives the marquee)
- `src/data/projects.js` — all project cards

To add a new project, append an object to `src/data/projects.js`:

```js
{
  id: 5,
  category: 'AI & ML',
  domain: 'Domain Name',
  title: 'Project Title',
  subtitle: 'Short one-line subtitle',
  description: 'Problem, solution, and how it works in 4–6 concise sentences.',
  highlight: 'Key achievement or architectural choice',
  stack: ['Python', 'FastAPI', 'Docker'],
  githubUrl: 'https://github.com/manav15dhupar-ux/repo-name',
  liveUrl: 'https://example.com', // or null to show a non-clickable badge
  liveLabel: 'Live',              // 'Live' or 'Demo' (ignored when liveUrl is null)
  // badge: 'Open source · MIT',  // shown only when liveUrl is null
}
```

## 4. Setting Up the Contact Form (Web3Forms)

1. Go to [web3forms.com](https://web3forms.com/) and request a free access key for `manavdhupar006@gmail.com`.
2. Add the key to your local `.env` file (never commit `.env`):

```env
VITE_WEB3FORMS_KEY=your_real_access_key_here
```

3. Restart `npm run dev` so Vite picks up the environment variable.

The form includes client-side validation, a hidden spam honeypot (`botcheck`), and accessible loading / success / error states.

## 5. Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/manav15dhupar-ux/<your-repo-name>.git
git push -u origin main
```

Double-check `git status` before pushing to confirm `.env` is ignored.

## 6. Deploying on Vercel

1. Sign in to [vercel.com](https://vercel.com/) and click **Add New… → Project**.
2. Import your GitHub repository.
3. Keep the auto-detected settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Open **Environment Variables** and add:
   - **Name:** `VITE_WEB3FORMS_KEY`
   - **Value:** your Web3Forms access key
   - **Environments:** Production, Preview, and Development
5. Click **Deploy**.
6. *(Optional)* Update `og:url` in `index.html` to match your final Vercel URL (e.g., `https://manavdhupar.vercel.app`). If you want PNG social previews for platforms that ignore SVG (like X/LinkedIn), export `public/og-image.svg` to `public/og-image.png` (1200×630) and update the two `og:image` / `twitter:image` tags.

## Pre-Launch Checklist

- [ ] `public/manav.jpg` added and cropped cleanly
- [ ] `public/Manav_Dhupar_Resume.pdf` added and downloads correctly
- [ ] `VITE_WEB3FORMS_KEY` added in `.env` (local) and Vercel Environment Variables (prod)
- [ ] Test sending one real contact form message and verify delivery to `manavdhupar006@gmail.com`
- [ ] Update `og:url` in `index.html` after your Vercel domain is assigned
- [ ] Optional: convert `public/og-image.svg` → `public/og-image.png` for LinkedIn/X previews
- [ ] Verify every `MENU` link, GitHub link, Live link, and mobile layout
