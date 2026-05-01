# Joseph Kim — Portfolio

Personal portfolio website built with HTML, CSS, JavaScript, and GSAP.

## Running locally

This is a static site — no build step, no dependencies to install.

### Option 1: Open directly in browser (simplest)

```bash
open index.html
```

Or just double-click `index.html` in Finder.

> **Note:** Some browsers restrict local font loading over `file://`. If fonts look wrong, use one of the server options below.

---

### Option 2: npx serve (recommended)

Requires Node.js installed.

```bash
npx serve .
```

Then visit `http://localhost:3000`

---

### Option 3: Python

```bash
# Python 3
python3 -m http.server 8080
```

Then visit `http://localhost:8080`

---

## File structure

```
Portfolio/
├── index.html          # Main portfolio page
├── styles.css          # All styles
├── script.js           # GSAP animations + typewriter logic
└── typewriter-hero.html # Standalone typewriter component
```

## Stack

- **HTML / CSS / JavaScript** — no frameworks
- **GSAP 3** + ScrollTrigger + ScrollToPlugin — animations
- **Google Fonts** — Indie Flower (display), DM Sans (body), DM Mono (labels)
