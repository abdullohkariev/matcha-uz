# matcha: cafe

**Live site:** [shosh-digital-tech.github.io/matcha-uz](https://shosh-digital-tech.github.io/matcha-uz/)

Landing page for **matcha: cafe** — a specialty matcha café in Tashkent, Uzbekistan, located at Akay City, Kary Niyazi 11.

## About

A single-page website built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools — just static files.

**Sections:**
- **Hero** — animated matcha bowl SVG, location & hours at a glance
- **Place** — café story and what makes the matcha special (sourced from Uji, Japan)
- **Menu** — full drink menu (signatures, lattes, teas) and desserts, rendered from JS data
- **Ritual** — ceremonial matcha tin available for retail purchase
- **Visit** — address, hours with live open/closed status (Tashkent timezone), contact links

## Tech

- Pure HTML / CSS / JS — no dependencies
- Scroll reveal via `IntersectionObserver`
- Live open/closed status pill using `Intl.DateTimeFormat` with `Asia/Tashkent` timezone
- Seamless CSS marquee animation
- Fully responsive with a mobile hamburger nav
- Fonts: Geist, Instrument Serif, DM Mono (Google Fonts)

## Structure

```
matcha-cafe/
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── drinks/       # drink photo per menu item
    ├── tin.jpg
    ├── cheesecake-matcha.jpg
    ├── cookies-*.jpg
    ├── raspberry-chocolate-matcha.jpg
    └── roll-raspberry.jpg
```

## Info

- **Address:** Akay City, ул. Кары Ниязи 11, Tashkent
- **Hours:** Daily 10:00 – 23:00
- **Instagram:** [@matcha.uz](https://www.instagram.com/matcha.uz)

---

Built by [Shosh Digital](https://shoshdigital.uz)
