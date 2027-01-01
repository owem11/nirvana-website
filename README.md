# Nirvana Lucid Control — Website

The official single-page download and introduction site for [Nirvana Lucid Control](https://github.com/owem11/nirvana-lucid-control), a native Windows 11 companion app for boAt Nirvana Lucid earbuds.

## Features

- Minimalist white-first single-page design with bold typography and subtle red accents (`#DC2626`).
- Smooth GSAP `ScrollTrigger` reveal animations.
- Interactive floating product hero using real transparent cutouts with a **Black / White** colorway switcher.
- Responsive bento grid showcasing real app UI screenshots (Dashboard, `Win+A` Taskbar Flyout with **Compact / With Media** toggle, Listening Modes, Custom Sound EQ, and Personalise).
- High-contrast showcase for the Dynamic Island / notch overlay (**Compact**, **Expanded Media**, and **Battery Popover**).
- Live GitHub Releases integration that fetches the latest release tag and `.exe` / `.zip` download links (with file sizes in MB and a clean fallback to the releases page).

## Tech Stack

- **React 19**
- **Vite 6**
- **Tailwind CSS v4**
- **GSAP** (`ScrollTrigger`)
- **lucide-react**

## Project Structure

```text
nirvana-website/
├── public/
│   ├── assets/         # Transparent product cutouts (black & white) and app icon
│   └── screenshots/    # Real Windows 11 app UI screenshots
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── EarbudsStage.jsx
│   │   ├── Features.jsx
│   │   ├── NotchShowcase.jsx
│   │   ├── Download.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── vite.config.js
```

## Local Development

```bash
git clone https://github.com/owem11/nirvana-website.git
cd nirvana-website
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Links

- App repository: https://github.com/owem11/nirvana-lucid-control
- Latest releases: https://github.com/owem11/nirvana-lucid-control/releases/latest
