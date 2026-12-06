# Kaisa Nuridin — Personal Academic & Engineering Portfolio

Live HTTPS Website: **https://kaisanuridin.freedev.app**

Built for **Software Engineering — TSIS #01** at Kazakh-British Technical University (KBTU) following a traceable vibe-coding engineering process (Requirements → Design & UML → Implementation → Testing & Review → Deployment).

## Features
- **Trilingual Support (UTF-8):** Complete Kazakh (`kk`), Russian (`ru`), and English (`en`) content, navigation, metadata, and form validation messages.
- **Persistent Language Selection:** Switch languages from any section without losing scroll position (`?lang=kk|ru|en` + `localStorage`).
- **Responsive & Accessible:** Semantic HTML5 landmarks, skip-to-content link, WCAG AA color contrast (`>= 4.5:1`), keyboard focus states, mobile drawer navigation, and `prefers-reduced-motion` support.
- **Privacy-First Static Architecture:** Zero tracking scripts, zero cookies, zero exposed personal identifiers or secrets, served strictly over HTTPS on InfinityFree.

## Repository Structure
```text
.
├── index.html                 # Main semantic HTML5 page
├── styles.css                 # Responsive design system & animations
├── i18n.js                    # Separated Kazakh, Russian, and English dictionaries
├── app.js                     # Language switcher, mobile menu, reveal animations, form validation
├── 404.html                   # Custom trilingual 404 error page
├── .htaccess                  # HTTPS enforcement & 404 routing for InfinityFree
├── AGENTS.md                  # AI coding workflow rules, scope, and acceptance criteria
├── LICENSE                    # MIT License
└── docs/
    └── diagrams/
        ├── use-case.mmd       # Editable Mermaid Use-Case diagram
        └── component.mmd      # Editable Mermaid Component Architecture diagram
```

## Local Preview
No build step or external packages are required. Open `index.html` directly in any modern browser, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment (InfinityFree)
Upload `index.html`, `styles.css`, `i18n.js`, `app.js`, `404.html`, and `.htaccess` into the `htdocs/` directory via InfinityFree File Manager or FTP.

## License & Reused Components
- Project code is released under the **MIT License** (`LICENSE`).
- Zero third-party CSS/JS frameworks or external tracking libraries are bundled; all styling and scripting are custom-authored.
