# Nirvana Lucid Control — Official Download Website

## 1. Overview
A crisp, single-page introduction and download website for **Nirvana Lucid Control**, a native Windows 11 companion app for boAt Nirvana Lucid earbuds.
- **No dark theme / no theme toggle.** Strictly a light, white-first aesthetic.
- **No interactive app simulations.** Use the real static UI screenshots from `public/screenshots/`.
- **Single-page layout** with smooth anchor scrolling, bold animated typography, and an interactive Three.js 3D hero showcasing the earbuds and charging case.
- **Direct GitHub integration:** Automatically links to the latest release assets from `https://github.com/owem11/nirvana-lucid-control`.

## 2. Tech Stack
- **Framework:** Vite + React (TypeScript or JavaScript)
- **Styling:** Tailwind CSS
- **3D Graphics:** Three.js (vanilla Three.js in a dedicated React component for tight control and clean bundle size)
- **Animations:** GSAP + ScrollTrigger (for bold heading reveals and smooth scroll choreography)
- **Icons:** `lucide-react`

## 3. Visual Design System
- **Color Palette (~90% White/Black, ~10% Red):**
  - Primary Background: `#FFFFFF`
  - Secondary Surface / Cards: `#F6F6F7`
  - Subtle Borders: `#E5E5E7`
  - Primary Text / Ink: `#0A0A0A`
  - Secondary Text: `#52525B`
  - Accent Red (sparingly): `#E11D48` or `#DC2626` — used **only** for the case LED dot, tiny active indicators, key hover states, a single period/highlight in the hero, and primary CTA accents.
- **Typography:**
  - Bold, tight-tracked display font for headings (e.g., `Space Grotesk` or `Plus Jakarta Sans` at weights 700–800, loaded via Google Fonts).
  - Clean sans-serif (`Inter`) for body copy and UI labels.
- **Aesthetic:** Minimalist, industrial-design feel (think Apple/Nothing hardware landing pages). Generous whitespace, sharp typography, thin borders, and soft realistic drop shadows under screenshots. No cluttered footers or redundant animations.

## 4. Interactive 3D Earbuds & Case (Hero Centerpiece)
Build a **procedural Three.js** model of the boAt Nirvana Lucid charging case and both stemmed earbuds (no external `.glb` required):
- **Appearance:** Sleek matte/satin black rounded-pebble charging case (with subtle specular highlights so it pops against the pure white `#FFFFFF` background), a hinged top lid, interior recessed slots, and a tiny glowing **red LED status dot** on the front. Inside sit two sculpted black/charcoal stemmed earbuds (left & right) with silicone ear tips and tiny metallic/white detail accents.
- **Lighting:** Soft studio lighting using `HemisphereLight`, directional key/rim lights, and a subtle `PMREMGenerator` room environment so curved plastic looks crisp and premium. Include a soft contact shadow beneath the case.
- **Interactive Controls & Pull-Out Animation:**
  - **Open / Close Lid:** Hinged lid smoothly rotates open (`~105°`).
  - **Pull Out Both Earbuds:** Both the left and right earbuds smoothly lift straight up and slightly outward from their slots, rotating slightly toward the viewer for inspection.
  - **Direct Click / Toggle:** Clicking the case opens/closes the lid; once open, clicking an individual earbud (via raycasting) pulls it out or snaps it back in. Also provide clean, minimal pill buttons directly below the 3D canvas: `Open Case`, `Pull Out Buds`, and `Reset View`.
  - **Desktop Orbit:** Smooth `OrbitControls` (damping enabled, zoom disabled or tightly clamped so scrolling works naturally).
  - **Mobile Responsiveness:** Disable touch-drag orbiting by default on mobile (`< 768px`) so users can scroll the page freely without getting trapped in the canvas. Provide a small `Inspect 3D` toggle button on mobile to enable full 360° touch rotation when desired.
- **Performance:** Properly handle `ResizeObserver`, cap pixel ratio at `Math.min(window.devicePixelRatio, 2)`, and dispose of geometries/materials on unmount.

## 5. Page Sections (Single Page)

### A. Sticky Minimal Navbar
- Left: Bold wordmark **Nirvana Lucid** with a tiny red dot (`#DC2626`).
- Center (desktop): `Features`, `Notch`, `Download` anchor links.
- Right: `GitHub` icon/link (`https://github.com/owem11/nirvana-lucid-control`) + compact black `Download` button.
- Subtle frosted white backdrop (`bg-white/80 backdrop-blur-md border-b border-neutral-200`).

### B. Hero Section
- Two-column layout on desktop (stacked on mobile):
  - **Left:** Oversized bold animated heading (e.g., `Control your` / `Lucid.` with a red period), crisp 1–2 line subtitle ("The native Windows 11 companion for boAt Nirvana Lucid. Battery, ANC, EQ, and notch controls—without the bloat."), primary `Download for Windows` button (black pill, subtle red hover/dot, smooth-scrolls to Download or triggers latest asset), and secondary `View on GitHub` link.
  - **Right:** The interactive 3D Three.js earbuds/case canvas + compact `Open Case` / `Pull Out Buds` / `Reset` pill controls underneath.
- Subtle GSAP stagger entrance animation on the heading lines, subtitle, and buttons.

### C. Feature Showcase (`#features`)
A clean, spacious bento grid / alternating showcase displaying the real app screenshots from `/screenshots/` with GSAP scroll-reveal animations:
1. **At-a-Glance Dashboard** (`overview.png`) — Live Left, Case, and Right battery rings plus instant connection status.
2. **Taskbar Flyout** (`flyout.png` & `flyout_light.png`) — Quick `Win+A` style bottom-slide flyout for fast controls without opening the full window. Show `flyout.png` and `flyout_light.png` side-by-side or with a clean static toggle (`Compact` / `With Media`).
3. **Listening Modes** (`modes.png`) — Switch seamlessly between ANC, Ambient, and Normal modes, plus SpeakThru.
4. **Custom Sound EQ** (`soundeq.png`) — Fine-tune your audio with built-in presets and a clean visual equalizer curve.
5. **Personalise** (`personalise.png`) — Adjust accent colors, behavior, startup options, and synced Light/Dark themes.

*Note: Do not use `overview_dark.png` on the page; keep the grid visually cohesive in light mode.*

### D. Dynamic Island / Notch Overlay (`#notch`)
A dedicated, high-contrast rounded dark container (`bg-[#0A0A0A] text-white`) sitting inside the white page so the dark notch screenshots blend naturally:
- Bold heading: `A notch that actually helps.`
- Display the three real states cleanly with labels underneath:
  - **Compact** (`notch_collapsed.png`) — Minimal track info & playback controls.
  - **Expanded Media** (`notch_opened.png`) — Album art, scrubber, and media controls.
  - **Battery Popover** (`notch_battery.png`) — Instant Left, Case, and Right battery readout.

### E. Download Section (`#download`)
- Clean centered layout with bold heading (`Ready for Windows 11.`).
- **Dynamic GitHub Releases Fetch:**
  - On mount, fetch `https://api.github.com/repos/owem11/nirvana-lucid-control/releases/latest`.
  - Display the latest release tag (e.g., `v0.9.0` or whatever the API returns).
  - Detect `.exe` (Installer) and `.zip` (Portable) assets from `data.assets` and render crisp download buttons pointing directly to each asset's `browser_download_url` (showing file size in MB).
  - **Fallback:** If the API fails or rate-limits, seamlessly display a single primary `Download Latest Release` button pointing to `https://github.com/owem11/nirvana-lucid-control/releases/latest` (and a link to the full repo).
- **Brief Note:** A small, unobtrusive helper line mentioning Windows 10/11 support and that Windows SmartScreen may show a prompt because the app is open-source and unsigned (`More info → Run anyway`).

### F. Minimal Footer
- Single clean row with `border-t border-neutral-200`:
  - Left: `Nirvana Lucid Control` — Open-source companion app for Windows.
  - Right: `GitHub Repo` · `Releases` links.