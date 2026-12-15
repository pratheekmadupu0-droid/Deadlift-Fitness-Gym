# Testing & Quality Assurance Report — Deadlift Fitness Studio

**Build Mode:** Unofficial Demonstration (`VITE_DEMO_MODE=true`, `noindex, nofollow`)  
**Workspace:** `c:\Users\Pratheek Madupu\OneDrive\Desktop\physio clinic`  

---

## 1. Automated Build & Static Analysis (Post-Final Edit)

| Check | Command | Result | Observed Details |
| :--- | :--- | :--- | :--- |
| TypeScript check | `npx tsc -b` | Passed (`exit 0`) | 0 type errors |
| Linting | `npm run lint` | Passed (`exit 0`) | 0 ESLint errors or warnings |
| Production build | `npm run build` | Passed (`exit 0`) | `vite v7.3.8` built 2054 modules in `4.49s` |

### Production Bundle Output
- `dist/index.html`: `2.25 kB` (`gzip: 0.97 kB`)
- `dist/assets/index-spzkLhcH.css`: `49.24 kB` (`gzip: 8.45 kB`)
- `dist/assets/vendor-DiUDgOX0.js`: `3.97 kB` (`gzip: 1.44 kB`)
- `dist/assets/icons-DvfjLdCq.js`: `12.73 kB` (`gzip: 5.12 kB`)
- `dist/assets/motion-DdNdH5JR.js`: `94.97 kB` (`gzip: 31.38 kB`)
- `dist/assets/index-DvK5ztEt.js`: `334.95 kB` (`gzip: 97.65 kB`)

---

## 2. Headless Chrome Browser Audit (`vite preview`)

Executed against the freshly built `dist/` bundle via Chrome DevTools Protocol (`--headless=new`).

### DOM, SEO & Asset Integrity
- **Page `<title>`:** `Deadlift Fitness Studio | Gym & Strength Training in Safilguda, Malkajgiri, Hyderabad`
- **Primary `<h1>`:** `BUILT TO BREAK LIMITS.`
- **Robots Meta:** `noindex, nofollow`
- **Canonical Link:** `https://deadlift-fitness-studio.vercel.app`
- **Favicon:** `/favicon.svg`
- **Structured Data (`application/ld+json`):** Present (`hasJsonLd: true`)
- **Visible Images Checked:** `12` (`brokenVisibleImgs: []`)
- **Console Errors / Exceptions:** `0`
- **Failed Local HTTP Requests:** `0`

### Responsive Overflow Check (Horizontal Scroll Audit)
All 8 tested viewport widths recorded zero positive horizontal overflow (`scrollWidth - innerWidth <= 0`):

| Viewport Width | `scrollWidth` | Overflow (`px`) |
| :--- | :--- | :--- |
| `320px` | `320` | `0` |
| `375px` | `375` | `0` |
| `390px` | `390` | `0` |
| `430px` | `430` | `0` |
| `768px` | `753` | `-15` |
| `1024px` | `1009` | `-15` |
| `1440px` | `1425` | `-15` |
| `1920px` | `1905` | `-15` |

### Functional Controls Verified
- **Facilities Slider:** Clicking next advanced from `"Strength & Deadlift Platform"` to `"Free Weights & Dumbbell Bay"` (`changed: true`).
- **BMI Calculator:** Empty submit showed validation (`hasErr: true`); `175 cm` / `72 kg` computed `23.5` (`has235: true`); `RESET` cleared state (`cleared: true`).
- **Gallery Filter & Lightbox:** Filtering `EQUIPMENT` showed `1` item (`filteredCount: 1`), `ALL` showed `6` items (`allCount: 6`); lightbox opened (`dialogOpen: true`), stepped to `02 /` (`slide2: true`), and closed cleanly (`dialogClosed: true`).
- **Membership Enquiry Modal & Form:** `ENQUIRE ANNUAL` opened modal (`modalOpened: true`), zero duplicate element IDs across page + modal (`dupIdsCount: 0`), validation triggered (`validationShown: true`), Demo Mode preview generated prefilled WhatsApp message with `Name: Arjun Reddy`, `Preferred membership: Annual`, and valid `https://wa.me/917702297173?text=...` URI (`waHrefValid: true`).
- **FAQ Accordion:** Second FAQ button toggled `aria-expanded` from `"false"` to `"true"`.
- **Mobile Menu (`375px`):** Drawer opened (`drawerVisible: true`) and closed (`drawerClosed: true`).
- **Program & Privacy Modals:** Both program detail modal (`progOpen: true`) and Privacy Policy modal (`privOpen: true`) opened and closed via close controls.

---

## 3. Unverified Items / Limitations Disclosed
- Lighthouse numeric scores were not run in this session and are therefore not claimed.
- Business details (`+91 77022 97173`, operating hours, membership pricing, trainer credentials, testimonials, Google Maps pin) remain provisional/unverified until owner confirmation; `Trainers` and `Testimonials` sections remain hidden (`isVerified: false`).
- External third-party destinations (Google Maps and `wa.me` outbound links) were verified for URL formatting but not clicked through to live external servers.
