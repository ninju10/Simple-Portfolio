<div align="center">

# ⚡ Nischal KC — Portfolio

**A fast, animated, full-stack developer portfolio built with React 19, Tailwind CSS v4, and Framer Motion.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-BB4FF0?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br />

![Portfolio Hero](https://placehold.co/900x500/07080f/a78bfa?text=Nischal+KC+Portfolio&font=syne)

<br />

[🌐 Live Demo](https://nischalkc.dev) · [📬 Contact](mailto:kcnischal255@gmail.com) · [🐙 GitHub](https://github.com/ninju10)

</div>

---

## 📸 Screenshots

<div align="center">

| Dark Mode | Light Mode |
|:---------:|:----------:|
| ![Dark Mode](https://placehold.co/440x280/07080f/a78bfa?text=Dark+Mode&font=syne) | ![Light Mode](https://placehold.co/440x280/ffffff/e63019?text=Light+Mode+(Brutalist+Red)&font=syne) |

| Mobile View | Projects Section |
|:-----------:|:----------------:|
| ![Mobile](https://placehold.co/220x400/07080f/00f2ff?text=Mobile+View&font=syne) | ![Projects](https://placehold.co/440x280/07080f/8b5cf6?text=Projects+Section&font=syne) |

</div>

---

## ✨ Features

- 🌑 **Dark / Light mode** — toggle between deep-space dark and Brutalist Red light theme
- 🌠 **Animated star canvas** — 160 twinkling stars with cyan tint, running on `requestAnimationFrame`
- 🪐 **Orbital avatar** — circular hero photo with 3 spinning rings and orbiting dots
- 🎬 **Scroll animations** — every section fades and slides in using Framer Motion
- 📊 **Live stat counters** — ease-out cubic number animations triggered on scroll
- 🎯 **Animated skill bars** — colour-matched gradient bars per technology
- 📱 **Fully responsive** — mobile-first layout, avatar hidden on small screens, hamburger nav
- 📬 **Working contact form** — with field focus states, validation, and success screen
- 🔍 **SEO ready** — Open Graph, Twitter Card, JSON-LD structured data, canonical URL
- ♿ **Accessible** — ARIA roles, `aria-current`, `aria-label`, `role="progressbar"` on skill bars
- ⚡ **Performance** — all heavy components wrapped in `React.memo`, debounced resize handlers
- 🚀 **Scroll progress bar** — thin gradient bar at the very top of the page

---

## 🗂 Project Structure

```
optimize/
├── public/
│   ├── hero.jpg          # Hero avatar photo (circular crop)
│   └── aboutme.jpg       # About section photo (card)
├── src/
│   ├── components/
│   │   ├── Contact.jsx        # Contact form + info
│   │   ├── Meteors.jsx        # Shooting meteor animation
│   │   ├── Navbar.jsx         # Pill nav + mobile menu
│   │   ├── ProjectCard.jsx    # Individual project card
│   │   ├── RoleRotator.jsx    # Typing role switcher
│   │   ├── ScrollProgress.jsx # Top progress bar
│   │   ├── Skills.jsx         # Skill bars grid
│   │   ├── StarBackground.jsx # Canvas star field
│   │   ├── StatsCounter.jsx   # Animated stat numbers
│   │   └── ThemeToggle.jsx    # Dark/light toggle button
│   ├── lib/
│   │   ├── projects.js        # Project data
│   │   └── utils.js           # cn() helper
│   ├── pages/
│   │   ├── Home.jsx           # Main page (all sections)
│   │   └── NotFound.jsx       # 404 page
│   ├── App.jsx
│   ├── index.css              # Tailwind v4 + theme tokens
│   └── main.jsx
├── index.html                 # SEO meta, JSON-LD, OG tags
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/ninju10/portfolio.git
cd portfolio/optimize

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔧 Customisation

### Adding Your Photos

Drop your images into `/public` and they're live instantly:

| File | Used In |
|------|---------|
| `public/hero.jpg` | Hero section — circular crop with orbital rings |
| `public/aboutme.jpg` | About section — full card photo |

### Updating Your Info

| What | Where |
|------|-------|
| Name, bio, links | `src/pages/Home.jsx` — `socials` array and text content |
| Projects | `src/lib/projects.js` — title, description, tech, color, links |
| Skills & levels | `src/components/Skills.jsx` — `skills` array |
| Stats (15+, 2+…) | `src/components/StatsCounter.jsx` — `stats` array |
| Contact email | `src/components/Contact.jsx` |
| SEO / meta | `index.html` — title, description, OG tags, JSON-LD |

### Changing Theme Colours

Open `src/index.css` and edit the CSS variables:

```css
/* Light mode */
:root {
  --primary: 9 88% 50%;        /* Brutalist Red */
  --background: 0 0% 100%;     /* Pure white */
  --foreground: 0 0% 4%;       /* Near black */
}

/* Dark mode */
.dark {
  --primary: 262 70% 68%;      /* Violet */
  --background: 230 22% 4%;    /* Deep space */
  --cyan-raw: 188 94% 55%;     /* Cyan accent */
}
```

---

## 🧱 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [React](https://react.dev) | 19 | UI framework |
| [Vite](https://vitejs.dev) | 7 | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion) | 12 | Animations & transitions |
| [Lucide React](https://lucide.dev) | 0.563 | Icon library |
| [React Router](https://reactrouter.com) | 7 | Client-side routing |
| [Radix UI](https://www.radix-ui.com) | — | Accessible UI primitives |

---

## 📄 Sections

| Section | Description |
|---------|-------------|
| **Hero** | Name, animated role rotator, bio, CTAs, social links, orbital avatar |
| **Stats** | Animated counters — projects, years, technologies, passion |
| **About** | Photo card, bio, tech checklist, journey timeline |
| **Skills** | Animated gradient skill bars for 10 technologies |
| **Projects** | Colour-coded project cards with hover glows |
| **CTA Banner** | Radial gradient banner with dot grid, freelance call to action |
| **Contact** | Info cards + working form with validation |
| **Footer** | 3-column grid — brand, quick links, contact details |

---

## 🔍 SEO

The `index.html` is fully optimised out of the box:

- ✅ Descriptive `<title>` and `<meta name="description">`
- ✅ Open Graph tags for rich link previews
- ✅ Twitter Card metadata
- ✅ JSON-LD `Person` structured data for Google
- ✅ `<link rel="canonical">` to prevent duplicate indexing
- ✅ `<meta name="robots" content="index, follow">`

> **Before deploying** — update the domain from `nischalkc.dev` to your actual URL in `index.html`.

---

## ♿ Accessibility

- Semantic HTML — `<main>`, `<section>`, `<footer role="contentinfo">`, `<address>`, `<nav aria-label>`
- All images have descriptive `alt` text
- Form `<label>` elements use `htmlFor` to link to inputs
- Skill bars use `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`
- Nav active link uses `aria-current="page"`
- Mobile menu uses `aria-expanded` and `role="menu"` / `role="menuitem"`
- Social icon links all have `aria-label`

---

## 📦 Scripts

```bash
npm run dev       # Start dev server at localhost:5173
npm run build     # Production build to /dist
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

---

## 🤝 Contributing

This is a personal portfolio but feel free to fork it and make it your own. If you spot a bug, open an issue.

---

## 📝 License

Released under the [MIT License](LICENSE). Use it, fork it, ship it.

---

<div align="center">

Built by **[Nischal KC](https://github.com/ninju10)** · Kathmandu, Nepal 🇳🇵

⭐ Star this repo if you found it useful!

</div>