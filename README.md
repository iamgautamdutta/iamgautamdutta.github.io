# Gautam Dutta | 3D Portfolio

Personal 3D portfolio website of **Gautam Dutta**, an AI & Data Science student and full-stack developer from New Delhi, India.

**Live site:** https://iamgautamdutta.github.io

---

## What's Inside

- **Interactive 3D Hero Background:** Real-time WebGL (`Three.js`) crystalline core, orbital rings, and depth starfield with pointer-reactive camera parallax and 3D portrait frame.
- **Full 3D Showcase Stage:** Dedicated interactive `Three.js` + `OrbitControls` stage where visitors can drag 360°, zoom, toggle auto-orbit, and switch between procedural 3D models for each flagship project.
- **3D Hover & Scroll Cards:** Perspective tilt, cursor spotlight glare, and scroll-reveal depth choreography across stats, skills terminal, project cards, milestones, certificates, resume card, and contact form.
- **Complete Visual Overhaul:** Spatial dark & light themes (syncing both CSS and live 3D WebGL lighting), glassmorphic navigation, skill stack filter, copy-to-clipboard email, and multi-image certificate/internship lightbox.

## Sections

- **Hero:** Interactive 3D WebGL scene, downward title mirror reflection, studio portrait, and typing intro
- **About:** Bio and 3D-tilting stat cards
- **Skills:** Interactive category filters (`AI / ML & 3D`, Frameworks, Cloud & Tools, Core) and 6-tile 3D terminal explorer
- **3D Stage:** Full 360° interactive Three.js showcase for all 4 projects
- **Work:** Featured project 3D cards linking to live deployments, public GitHub code repositories, and 3D Stage inspection
- **Journey:** Reverse-chronological experience & education timeline + scrollable internship documents
- **Certifications & Milestones:** Scrollable certificate gallery with lightbox viewer
- **Resume:** Interactive 3D CV preview card and PDF download
- **Contact:** Email copy button, social links, and direct contact form (with `mailto:` fallback)

## Featured Projects

| Project | What it is | Live Demo | Source Code |
| --- | --- | --- | --- |
| **RentndBuy** | Direct owner-to-tenant real-estate platform for Palam, Delhi | https://rentndbuy.vercel.app/ | Private |
| **SentinelGuard** | Real-time RTO risk scoring for Indian COD orders using LightGBM | https://sentinelguard-phi.vercel.app/ | https://github.com/iamgautamdutta/sentinelguard-Razorpay |
| **ResumeAI (Career Pro)** | Privacy-first AI resume analyzer and ATS career assistant | https://iamgautamdutta.github.io/ResumeAI/ | https://github.com/iamgautamdutta/ResumeAI |
| **FraudShield** | Credit card fraud monitoring console with explained risk signals | https://iamgautamdutta.github.io/FraudShield/ | https://github.com/iamgautamdutta/FraudShield |

## Built With

- HTML5, CSS3, Vanilla JavaScript (ES Modules)
- [Three.js](https://threejs.org/) (`0.170.0` via native browser `importmap` — zero build step required)
- Google Fonts: `DM Sans`, `DM Mono`, `Space Grotesk`
- Ready for instant GitHub Pages deployment

## Project Structure

```
.
├── index.html            # Semantic structure, importmap, and content
├── style.css             # Spatial 3D design system, themes, and responsive layout
├── scene3d.js            # Three.js Hero WebGL scene & Full 3D Showcase Stage
├── script.js             # 3D card tilts, scroll reveals, filters, lightbox, and UI logic
├── favicon.svg           # Site icon
├── gautam-portrait-clean.png
├── Gautam-Dutta-CV.pdf   # Resume
└── certificates/         # Certificate and internship document images
```

## Run Locally

Because `scene3d.js` uses ES Modules, serve the folder over a local static server (rather than `file://`):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy on GitHub Pages

No build step is needed:

1. Push the files to the `main` branch of `iamgautamdutta.github.io`.
2. Go to **Settings → Pages**.
3. Set Source to **Deploy from a branch**, select **main** and **/ (root)**.
4. Your 3D portfolio goes live automatically at `https://iamgautamdutta.github.io`.

## Contact

- **Email:** duttagautam410@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/iamgautamdutta/
- **GitHub:** https://github.com/iamgautamdutta
- **Instagram:** https://www.instagram.com/gautamdutta.co/

---

&copy; Gautam Dutta. The content, photos, certificates and resume in this repo belong to me. Please do not reuse them without permission.
