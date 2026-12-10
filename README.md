# MIPS Insurance — Student Demo Website

A static website for a fictional insurance company: home page, four coverage pages, a privacy notice and a quote request form (sent through Formspree).

> School project. The company, figures and offers are fictional. Use dummy data only.

## View it

- **Online:** GitHub Pages (Settings → Pages → deploy from `main`).
- **On your computer (Windows):** double-click `run-website.bat` (needs Python), then open http://localhost:5600

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home page and quote form |
| `home-insurance.html`, `life-insurance.html`, `health-insurance.html`, `auto-insurance.html` | Coverage detail pages |
| `privacy.html` | Privacy notice |
| `styles.css` → `theme.css` → `responsive.css` | Base layout, burgundy theme, mobile/tablet rules (load in this order) |
| `script.js` | Mobile menu, header shadow, quote form submission |
