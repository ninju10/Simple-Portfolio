# Nischal KC — Cartoon Space Portfolio 🚀

An animated, cel-shaded space adventure portfolio for **Nischal KC** — travel through skills, journey, and real GitHub projects aboard a tiny cartoon spaceship.

Built with **React 19 · Vite 7 · Tailwind CSS v4 · Framer Motion**.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build
npm run preview  # preview the build
npm run lint     # ESLint
```

## Highlights

- **Skippable intro scene** (remembered per session via `sessionStorage`)
- **Companion spaceship** rides the viewport edge with your scroll — tilting and flaring engines with scroll velocity; becomes a static progress marker on mobile / reduced motion
- **Real projects** loaded live from `api.github.com/users/ninju10/repos`, cached in `localStorage` (1h TTL) with skeletons, an offline snapshot fallback, fork labels, filters and a comic detail modal
- **GitHub mission control** — repo count, stars, forks, language bars and recent activity computed from live data
- **Honest content** — skill labels instead of fake percentages; the journey timeline links each milestone to a real repository; the contact console clearly opens your email app (no fake backend)
- **Two themes**: Deep Space (dark) & Dawn Station (light)
- **Optional synthesized sound effects** — off by default, visible toggle, never autoplays
- **Accessibility**: full `prefers-reduced-motion` support, semantic HTML, keyboard navigation, visible focus rings, labelled forms with validation
- No GitHub token anywhere in the frontend.

## Structure

```
src/
  components/   Hero, About, Skills, Journey, Projects, GitHubMissionControl,
                Contact, Navbar, Spaceship, IntroScene, SpaceBackground,
                ControlCluster, Footer, ui (buttons/panels/bubbles), art (SVG planets & friends)
  hooks/        useReducedMotionPref, useIsMobile, useScrollState,
                useActiveSection, useGithubRepos, useSound
  data/         profile & journey & skills facts, GitHub snapshot fallback
  context/      SoundContext
  pages/        Home, NotFound
```
