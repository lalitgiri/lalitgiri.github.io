# Interactive CV Plan — lalitgiri.github.io

## Goal
A single-page, interactive CV hosted on GitHub Pages at `https://lalitgiri.github.io/`, with dark/light mode, scroll animations, skill bars, project cards, and a print-friendly layout for PDF export.

---

## Files to create

| File | Purpose |
|------|---------|
| `index.html` | Semantic HTML5 structure: nav, hero, about, experience, education, skills, projects, contact, footer |
| `css/style.css` | All styling: dark/light themes, responsive grid, animations, print styles |
| `js/main.js` | Theme toggle, scroll-reveal animations, skill-bar fill, contact form handling, smooth scroll |
| `assets/profile.jpg` | (Optional) placeholder for your photo — you add the image later |
| `README.md` | Deployment instructions for GitHub Pages |

---

## Design & layout

- **Single-page scroll** (no page reloads between sections)
- **Hero section** — name, headline/tagline, location, email, LinkedIn/GitHub links, download CV button
- **About** — short summary paragraph
- **Experience** — reverse-chronological list: company, role, dates, 3–5 bullet achievements per role
- **Education** — degree, institution, graduation year, optional honors
- **Skills** — categorized (e.g. Languages, Frameworks, Tools) with animated progress bars
- **Projects** — card grid: title, description, tech stack, live/demo link, source link
- **Contact** — email + social links, optional simple contact form (mailto or Formspree)
- **Footer** — copyright + "Built with ❤️" note

## Interactivity (JavaScript)

1. **Dark / light mode toggle** — persists preference in `localStorage`, system-preference detection
2. **Scroll-reveal animations** — sections fade in as you scroll down (Intersection Observer)
3. **Animated skill bars** — fill up when they enter the viewport
4. **Smooth anchor scrolling** for nav links
5. **Print stylesheet** — hides nav/toggle, shows full content on one page for PDF printing
6. **Mobile-responsive** — hamburger menu on small screens, stack sections vertically

## Tech stack (vanilla, no build step)

- HTML5 semantic markup
- CSS3 (CSS variables for theming, Flexbox/Grid, transitions)
- Vanilla JavaScript (no frameworks — easy to host on GitHub Pages for free)
- Font Awesome or Google Fonts via CDN (optional, for icons and typography)

## GitHub Pages deployment steps

1. Create a repo named `lalitgiri.github.io` (username.github.io pattern serves from root automatically)
2. Push `index.html`, `css/`, `js/`, `assets/`
3. Enable Pages in repo settings → Source: Deploy from a branch → `main` branch, `/ (root)`
4. Site goes live at `https://lalitgiri.github.io/`

## Content placeholders (you fill in)

I will leave all personal content as obvious placeholders like `[Your Name]`, `[Job Title]`, `[Company]`, etc., so you can swap in your real details before deploying.

---

## Approval checklist before coding

- [ ] Do you want a single-page scrolling CV or multiple HTML pages?
- [ ] Do you have a photo for the hero section, or should I use a placeholder avatar?
- [ ] Any specific color preference (I'll default to a modern indigo/slate palette)?
- [ ] Do you want a working contact form, or just mailto/social links?
- [ ] Target roles/industry so I can order sections (e.g. put projects before experience for SWE roles)

Say the word and I'll write the code.
