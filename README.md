# Jishu Prakash — Developer Portfolio

A premium, animated, single-page developer portfolio built with **React + Vite**,
**Tailwind CSS**, and **Framer Motion** — inspired by the visual polish of
modern developer portfolios, with hand-crafted SVG illustrations woven through
every section.

![tech](https://img.shields.io/badge/React-18-6c63ff) ![tech](https://img.shields.io/badge/Vite-5-4cd6ff) ![tech](https://img.shields.io/badge/TailwindCSS-3-6c63ff) ![tech](https://img.shields.io/badge/Framer_Motion-11-4cd6ff)

## ✨ Features

- Animated hero with a typewriter role rotator and floating code illustration
- Scroll-reveal animations throughout (Framer Motion `whileInView`)
- Original section illustrations (no external image dependencies) for Hero,
  About, Skills, Experience, Projects, Education, Achievements, Contact & Footer
- Glassmorphism cards, gradient accents, animated orbit rings, glowing hover states
- Fully responsive (mobile menu, fluid grid layouts) down to small phones
- Scroll-spy navigation that highlights the active section
- Working contact form (opens a pre-filled email — no backend needed)
- Resume download button wired to a real PDF in `/public`
- Accessible: visible focus states, semantic headings, `aria-label`s, reduced-motion support
- SEO-ready `<head>` tags (title, description, Open Graph)

## 🧱 Tech Stack

| Layer      | Choice                                   |
| ---------- | ----------------------------------------- |
| Build tool | Vite 5                                    |
| UI library | React 18                                  |
| Styling    | Tailwind CSS 3 (custom design tokens)     |
| Animation  | Framer Motion 11                          |
| Icons      | react-icons                               |
| Fonts      | Space Grotesk, Inter, JetBrains Mono (Google Fonts) |

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── profile.jpg              # your photo
│   └── Jishu_Prakash_Resume.pdf # downloadable resume
├── src/
│   ├── components/
│   │   ├── illustrations/       # one SVG illustration component per section
│   │   ├── ui/                  # ScrollReveal, SectionHeading (shared helpers)
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js     # ALL editable content lives here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
├── .eslintrc.cjs
├── .env.example
└── .gitignore
```

## 🚀 Getting Started

**Requirements:** Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# → open http://localhost:5173

# 3. Build for production
npm run build
# → outputs to /dist

# 4. Preview the production build locally
npm run preview
```

## ✏️ Editing Content

Everything text-based (name, bio, skills, projects, experience, education,
achievements, social links) lives in **`src/data/portfolioData.js`** — update
that one file and every section updates automatically. No need to touch
component code unless you want to change layout or design.

To swap your photo or resume, just replace:
- `public/profile.jpg`
- `public/Jishu_Prakash_Resume.pdf`

(keep the same filenames, or update the paths in `portfolioData.js`)

## 🌐 Deploying to Vercel

1. Push this project to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite — framework preset: **Vite**, build command
   `npm run build`, output directory `dist`. Click **Deploy**.
4. Done — your portfolio is live. Every push to `main` will auto-redeploy.

No environment variables are required for the default setup (see
`.env.example` for optional future integrations like EmailJS).

## 🧩 Extending

- **Contact form**: currently opens a pre-filled `mailto:` link (zero
  backend). To make it submit silently in-page, wire up EmailJS or Formspree
  inside `src/components/Contact.jsx` `handleSubmit`.
- **More projects**: just add objects to the `projects` array in
  `portfolioData.js` — the grid and featured-card layout scale automatically.
- **Blog / case studies**: add a new route with `react-router-dom` if you
  outgrow the single-page format.

## 📄 License

Personal portfolio content (name, resume, bio, images) belongs to Jishu
Prakash. The code structure itself may be reused freely as a template.
