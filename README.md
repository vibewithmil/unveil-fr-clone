# unveil.fr Clone

A pixel-accurate clone of [unveil.fr](https://unveil.fr/) — a Paris contemporary creative studio — built with React + Vite + Three.js + GSAP + Tailwind CSS.

## Live Demo

Run locally:
```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Process

### 1. Recon with Playwright

Used Playwright to capture live screenshots of unveil.fr and extract the HTML/CSS source:

```python
from playwright.sync_api import sync_playwright

def capture(url, name):
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        page.goto(url, wait_until="networkidle")
        page.screenshot(path=f"screenshots/{name}.png", full_page=False)
        browser.close()
```

This revealed the actual stack (SvelteKit + DatoCMS + Three.js r173) and the real design:

- **Background**: `#fafafa`
- **Navigation**: Fixed top-left, 4 pill-shaped tabs, `pointer-events-none` on the header with `pointer-events-auto` on buttons — so the Three.js canvas receives mouse events even under the nav
- **Main view**: A `<canvas>` powered by `three.js r173` — not a CSS animation
- **Two view modes**: OVERVIEW (3D cascade) and INDEX (table list), toggled bottom-right
- **Project URLs**: `/salomon-shaping-new-futures`, `/cohl`, `/unfixed`, etc. — no `/projects/` prefix

### 2. Architecture Decision

Original site: SvelteKit + DatoCMS  
Clone stack: React + Vite (equivalent client-side SPA, easier to deploy anywhere)

| Original | Clone |
|---|---|
| SvelteKit | React + Vite |
| DatoCMS | Static `src/data/projects.js` |
| Three.js r173 | Three.js ^0.169 |
| Mux video | Placeholder images (picsum) |
| Custom fonts | DM Sans (Google Fonts) |
| SvelteKit routing | React Router v6 |

### 3. Three.js 3D Card Cascade

The signature animation — a diagonal fan of project image cards in 3D perspective — is the core of the OVERVIEW view.

**How it works:**

```js
// 22 cards spanning a diagonal from front-left-bottom to back-right-top
cardItems.forEach((project, i) => {
  const t = i / (CARD_COUNT - 1)  // 0 → 1

  mesh.position.set(
    THREE.MathUtils.lerp(-4.5, 5.0, t),   // left → right
    THREE.MathUtils.lerp(-2.5, 2.8, t),   // bottom → top
    THREE.MathUtils.lerp(3.5, -22, t)     // front → back (Z depth)
  )

  // All cards share the same tilt — shows perspective face-on
  mesh.rotation.y = -0.30
  mesh.rotation.x = 0.10
})
```

- **Perspective camera** at z=9 with 45° FOV — near cards appear large, far cards tiny
- **Drop shadow** via a slightly offset black plane behind each card
- **Mouse parallax** — camera position tracks mouse with 0.04 lerp factor
- **Raycasting** — detects hover/click on specific cards, navigates on click
- **GSAP** — canvas fade-in on load, card scale-up on hover

```js
// Smooth camera parallax
camera.position.x += (targetX - camera.position.x) * 0.04
camera.position.y += (targetY - camera.position.y) * 0.04
camera.lookAt(0, 0, 0)
```

### 4. Navigation

Exact match to the real site's HTML:

```html
<header class="pointer-events-none fixed top-0 left-0 z-[10] w-full p-1">
  <nav class="flex w-full sm:max-w-[36.25rem]">
    <ul class="flex w-full gap-x-0.5">
      <li class="flex w-1/4 flex-shrink-0 md:w-[12.5rem]">
        <a class="pointer-events-auto rounded-[6px] px-2.5 pt-10 pb-[7px]" href="/">
          UNVEIL® Projects
        </a>
      </li>
      ...
    </ul>
  </nav>
</header>
```

Key detail: `pt-10` (40px top padding) on each tab button makes the text sit at the **bottom** of a tall pill, matching the original's visual rhythm. `pointer-events-none` on the header ensures the Three.js canvas remains interactive.

### 5. GSAP Animations

- Nav: `opacity 0 → 1`, duration 1.2s, delay 0.4s, `power2.out`
- Canvas: `opacity 0 → 1`, duration 1.4s, delay 0.6s, `power2.out`
- INDEX rows: stagger `0.04s`, `y 8 → 0`, `power2.out`
- Project detail visuals: ScrollTrigger-based reveal, `y 30 → 0` per image

---

## File Structure

```
webclone/
├── index.html                    # Google Fonts (DM Sans)
├── vite.config.js
├── tailwind.config.js
├── src/
│   ├── App.jsx                   # React Router setup
│   ├── index.css                 # Base reset, #fafafa bg
│   ├── data/
│   │   └── projects.js           # All 5 projects with real slugs
│   ├── components/
│   │   ├── Navbar.jsx            # Tab-style nav, pointer-events trick
│   │   └── Footer.jsx
│   └── pages/
│       ├── Home.jsx              # Three.js canvas + INDEX list + toggle
│       ├── ProjectDetail.jsx     # Title left / desc right + scroll reveals
│       ├── Research.jsx
│       └── Studio.jsx
├── capture.py                    # Playwright screenshot capture scripts
├── capture2.py
├── capture3.py
├── verify.py                     # Clone verification screenshots
└── screenshots/                  # Reference + verification images
```

---

## Design Tokens

| Token | Value |
|---|---|
| Background | `#fafafa` |
| Text primary | `#0a0a0a` |
| Text muted | `#aaaaaa` |
| Border | `#ebebeb` |
| Nav tab active bg | `#ffffff` |
| Nav tab inactive bg | `#efefef` |
| Font | DM Sans, 300 weight |
| Nav tab padding | `px-2.5 pt-10 pb-[7px]` |
| Nav max width | `sm:max-w-[36.25rem]` (580px) |
| Tab border radius | `rounded-[6px]` |

---

## Tech Stack

- **React 18** + **Vite 5** — frontend framework + build tool
- **Three.js 0.169** — WebGL 3D card cascade
- **GSAP 3.12** + **ScrollTrigger** — animations and scroll reveals
- **Tailwind CSS 3** — utility-first styling
- **React Router v6** — client-side routing
- **Playwright** — live site capture and verification
