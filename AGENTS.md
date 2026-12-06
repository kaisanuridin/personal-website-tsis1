# AGENTS.md — AI Coding Workflow & Engineering Instructions

## Project Scope
Build and maintain a static, trilingual (Kazakh, Russian, English) personal academic portfolio for **Kaisa Nuridin** (KBTU, 3rd Year, Data Science & Machine Learning), deployed on InfinityFree over HTTPS (`https://kaisanuridin.freedev.app`).

## Non-Negotiable Constraints
1. **Truthfulness & Privacy:** Never fabricate grades, awards, or projects. Never include private identifiers (IIN/ID), home address, phone number, transcripts, or credentials.
2. **No Authentication:** Do not add fake/cosmetic login forms. All content on this site is strictly public.
3. **Zero-Dependency Static Stack:** Use semantic HTML5, clean vanilla CSS (`styles.css`), and modular vanilla JavaScript (`i18n.js`, `app.js`) so the site runs reliably on InfinityFree `htdocs/` with no build pipeline or paid services.
4. **Full Trilingual Parity:** Every visible text string, `<title>`, `<meta name="description">`, `aria-label`, and form validation message MUST exist in `kk`, `ru`, and `en` inside `i18n.js`.

## Conventions
- Keep content (`i18n.js`) separated from structure (`index.html`) and presentation (`styles.css`).
- Use UTF-8 encoding everywhere and dynamically update `<html lang="...">` on language switch.
- Respect WCAG AA contrast (`>= 4.5:1`), semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), keyboard focus indicators, and `prefers-reduced-motion`.
- Remove any unused code, placeholder lorem ipsum, or console debug logs before committing.

## Verification Commands
```bash
# Serve locally for desktop & mobile DevTools inspection
python3 -m http.server 8000

# Verify JS syntax with Node (if available)
node --check i18n.js && node --check app.js
```

## Acceptance Criteria Baseline
- **AC-01 (FR-01):** Language switcher changes all visible content and `<html lang>` between `kk`, `ru`, and `en` without losing page position.
- **AC-02 (FR-02):** Education section presents KBTU, major, and high school accurately.
- **AC-03 (FR-03):** Completed subjects and projects display accurately in all 3 languages.
- **AC-04 (FR-04):** Achievements include Republican Math Olympiad (2x), Zhautykov Olympiad, and ICPC.
- **AC-05 (FR-05):** Contact form validates empty/invalid name, email, and message fields with localized error messages.
- **AC-06 (FR-06):** Privacy statement and safe external links are accessible without exposing private personal data.
- **AC-07 (NFR-01):** Layout adapts cleanly at 375px (mobile) and 1440px (desktop) with no horizontal overflow.
- **AC-08 (NFR-03/04):** Site opens over HTTPS on InfinityFree with zero broken links and valid UTF-8 Cyrillic/Kazakh rendering.
