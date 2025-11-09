# Mrunal Chaudhari — Senior Backend Engineer Portfolio

Futuristic, motion-rich personal site for **Mrunal Diwakar Chaudhari**, showcasing Node.js microservices leadership, cloud-native delivery, and measurable impact stories.

https://github.com/user/repo

## ✨ Feature Highlights

- Dark neon aesthetic with glassmorphism, animated gradients, and 3D particle network background.
- Story-driven sections (Hero → About → Experience Pipeline → Projects → Visualizer → Awards → Ask My Resume → Contact).
- Interactive project modals with architecture notes and impact metrics.
- Chart-driven tech stack visualizer using Recharts (radar chart).
- Terminal-style "Ask My Resume" assistant highlighting leadership, culture, and architecture principles.
- Fully responsive layout tuned for Vercel deployments.

## 🛠 Tech Stack

- **React 19 + TypeScript** (Vite)
- **Tailwind CSS 3** with custom theme tokens
- **Framer Motion** for animation primitives
- **Three.js** (`@react-three/fiber`) for particle background
- **Recharts** for radar visualization
- **Lucide Icons**, `react-type-animation`, `clsx`

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Visit http://localhost:5173.

### Build & Preview

```bash
npm run build
npm run preview
```

## 📦 Deployment (Vercel Ready)

1. Push this repository to GitHub.
2. Import into Vercel (select the root directory).
3. Vercel auto-detects Vite; no extra configuration required.
4. Optionally add a `resume.pdf` in `/public` to power the "Download Resume" CTA.

## 🔧 Customization Notes

- Update profile data, timeline entries, and projects inside `src/App.tsx`.
- Adjust particle density or colors in `src/components/BackgroundNetwork.tsx`.
- Tailwind theme tokens live in `tailwind.config.js`.

## 📈 SEO & Metadata

- Update `index.html` `<title>` and add meta description (`Mrunal Chaudhari — Senior Backend Engineer (Node.js | Cloud | Microservices)`).
- Add OpenGraph and Twitter cards as needed before launch.

## 🧪 Linting

```bash
npm run lint
```

Tailwind directives inside `src/index.css` may surface warnings in plain CSS tooling; ensure the Tailwind language server is active in your editor.
