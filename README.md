# The Wrong-Address Dabba

> **An interactive, trilingual, accessibility-first 404 experience themed around a three-tier Indian tiffin carrier delivered one address off.**

---

## 1. Project Introduction

**The Wrong-Address Dabba** turns a standard `404 Not Found` dead end into a playful, genuinely helpful recovery journey. Rather than hiding missing pages behind a fake HTTP `200` Single-Page App fallback, the site serves real HTTP `404` responses from a root-level `/404.html` with root-relative assets and helps lost visitors find their way back cleanly.

---

## 2. Concept & Story

A friendly delivery bhaiya has accidentally delivered a gleaming three-tier stainless-steel Indian tiffin carrier (*dabba*) to the wrong address. The exact path the visitor requested is printed on the physical delivery tag hanging from the handle.

To help you get back on track, you can unpack the three tiers sequentially from bottom to top:
1. **Tier 1 (Bottom) — The Apology:** Reveals a warm masala chai biscuit and bhaiya's handwritten apology for counting from `1` on a zero-indexed street.
2. **Tier 2 (Middle) — The Redelivery:** Runs a local client-side Levenshtein and keyword suggestion engine against valid site routes to offer a corrected destination link (or real fallback stops if no confident match exists).
3. **Tier 3 (Top) — Delivery Complete:** Reveals a stamped delivery confirmation, marigold petal celebration, and smoothly moves keyboard focus to the primary recovery action.

---

## 3. Features

- **Genuine HTTP `404` Routing:** Valid routes (`/`, `/about`, `/projects`, `/contact`) return HTTP `200`; all unknown paths (including nested paths like `/a/b/c`, `/x.php`, and `/missing-page/`) return HTTP `404` with zero redirects or SPA fallbacks.
- **Sequential Three-Tier Interactive Dabba:** Native `<button>` controls stacked visually bottom-to-top, enforcing sequential unlocking, single-open per cycle, and a **"Pack it again"** reset control.
- **Smart Client-Side URL Suggestion Engine:** Normalizes paths (lowercase, strips query/hash/trailing slash/common extensions, evaluates last segment independently) and uses Levenshtein distance (`<= min(3, 40% of longer string)`) plus keyword hints.
- **Always-Visible Recovery Navigation:** **"Take me home"** and **"Go back"** appear before the interactive dabba in the DOM, remain visible at all times, handle fresh-tab history safely, and continue working as native links even if JavaScript is disabled.
- **Multilingual Support:** Instant switching between **English**, **हिन्दी (Hindi)**, and **ಕನ್ನಡ (Kannada)** with `<html lang>` updates and `sessionStorage` persistence wrapped in `try/catch`.
- **Hidden Easter Eggs:**
  - Clickable/keyboard-focusable **Mirchi the spice mouse** peeking behind the cotton potli bag.
  - Classic **Konami keyboard sequence** (`↑ ↑ ↓ ↓ ← → ← → B A`) unlocking a Golden Bhaiya VIP Pass.
- **Optional Web Audio Sound Effects:** Synthesized stainless-steel clinks, lid pop, bicycle bell, mouse squeak, and completion chime—strictly OFF by default and activated only on user toggle.
- **Offline Support via Service Worker:** Network-first navigation preserves live HTTP `200` and `404` responses online, while offline navigation to unknown paths serves the cached `/404.html` with a genuine HTTP `404` status (and cached valid routes continue returning HTTP `200`).
- **Accessibility & Motion Respect:** WCAG 2.2 AA contrast, `44×44px+` touch targets, `aria-expanded`/`aria-disabled`/`aria-live` announcements, `prefers-reduced-motion: reduce` support, and zero horizontal scroll down to `360px`.
- **Security Hardening:** Safe `decodeURIComponent` inside `try/catch`, strict `textContent` DOM updates (never `innerHTML` for URL paths), visual truncation with full screen-reader preservation, and strict CSP headers in `_headers`.

---

## 4. Technology Stack

- **HTML5** (semantic landmarks, native buttons/anchors, ARIA live regions)
- **CSS3** (custom properties, CSS Grid/Flexbox, keyframe microinteractions, `prefers-reduced-motion`)
- **Vanilla JavaScript (ES6+)** (zero frameworks, zero build step)
- **Inline & Root-Relative SVG** (custom tiffin carrier, bhaiya, spice mouse, marigold, and receipt art)
- **Web Audio API** (dependency-free sound synthesis)
- **Service Worker API** (offline 404 fallback with preserved HTTP `404` status)

---

## 5. Project Architecture & File Structure

```text
wrong-address-dabba/
├── index.html                  # Homepage (/)
├── 404.html                    # Custom 404 experience served for missing routes
├── about/
│   └── index.html              # About page (/about)
├── projects/
│   └── index.html              # Projects page (/projects)
├── contact/
│   └── index.html              # Contact page (/contact)
├── style.css                   # Design system, responsive layout, animations
├── app.js                      # Route registry, Levenshtein engine, UI state, SW registration
├── translations.js             # English, Hindi, and Kannada dictionaries
├── audio.js                    # Optional Web Audio API synthesizer
├── sw.js                       # Network-first + offline HTTP 404 Service Worker
├── _headers                    # Cloudflare Pages security and cache headers
├── README.md                   # Documentation
└── assets/
    ├── favicon.svg             # Tiffin favicon & header mark
    ├── dabba.svg               # Three-tier dabba illustration
    ├── bhaiya.svg              # Delivery bhaiya illustration
    ├── mouse.svg               # Hidden spice mouse & cloth potli
    └── decorations/
        ├── marigold.svg        # Decorative marigold flower
        └── receipt.svg         # Decorative route receipt
```

*(Note: A local development server and automated QA suite live outside the deployable site directory in `../wrong-address-dabba-dev/` so the static deploy root stays completely clean.)*

---

## 6. Local Setup Instructions

Because standard `python -m http.server` returns its built-in default error HTML on missing routes instead of `/404.html`, run the included zero-dependency local server from the workspace root or use Wrangler Pages Dev:

### Option A — Included Local Static Server (Python 3)
```bash
python wrong-address-dabba-dev/server.py
```
Then open `http://127.0.0.1:8788/` or any missing route like `http://127.0.0.1:8788/abuot` or `http://127.0.0.1:8788/a/b/c`.

### Option B — Cloudflare Wrangler Local Dev
```bash
cd wrong-address-dabba
npx wrangler pages dev .
```

---

## 7. How Custom 404 Routing Works

1. Every valid route exists as a real static HTML file (`/index.html`, `/about/index.html`, `/projects/index.html`, `/contact/index.html`).
2. There is **no** SPA fallback (`/* /index.html 200`) and **no** redirect rule (`/* /404.html 302`).
3. When a visitor requests any nonexistent path (e.g., `/abuot`, `/a/b/c`, `/x.php`, `/missing-page/`), Cloudflare Pages automatically serves `/404.html` directly at the requested URL with **HTTP status `404`**.
4. All stylesheets, scripts, and SVGs inside `404.html` use **root-relative paths** (`/style.css`, `/app.js`, `/assets/...`), so assets resolve reliably at every nesting depth.

---

## 8. Cloudflare Pages Deployment Instructions

1. Log in to the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Upload assets** (or connect your Git repository).
2. Set the build output / upload directory to `wrong-address-dabba` (no build command needed).
3. Or deploy via Wrangler CLI (manual deployment by developer):
   ```bash
   cd wrong-address-dabba
   npx wrangler pages deploy . --project-name wrong-address-dabba
   ```
4. Verify `_headers` is included in the uploaded directory so security headers and `/sw.js` cache headers are applied.

---

## 9. Verifying Real HTTP 404 Responses

Replace `YOUR-SITE` with `http://127.0.0.1:8788` (local) or your deployed `https://...pages.dev` URL:

```bash
# Valid routes must return HTTP 200
curl -I https://YOUR-SITE/
curl -I https://YOUR-SITE/about
curl -I https://YOUR-SITE/projects
curl -I https://YOUR-SITE/contact

# Missing routes must return HTTP 404 (not 200 or 302)
curl -I https://YOUR-SITE/random-missing-page
curl -I https://YOUR-SITE/abuot
curl -I https://YOUR-SITE/a/b/c
curl -I https://YOUR-SITE/x.php
curl -I https://YOUR-SITE/missing-page/
```

---

## 10. How the URL Suggestion Engine Works

`VALID_ROUTES` in `app.js` defines the authoritative list:
```js
const VALID_ROUTES = ["/", "/about", "/projects", "/contact"];
```
For any unknown `location.pathname`:
1. **Safe Decode:** Runs `decodeURIComponent` inside `try/catch`.
2. **Normalization:** Strips query strings/hashes, lowercases, collapses slashes, removes trailing slashes, strips common extensions (`.html`, `.htm`, `.php`, `.aspx`, `.jsp`), and extracts the last URL segment independently.
3. **Levenshtein Threshold:** Matches a route when `editDistance <= Math.min(3, 0.4 * Math.max(candidate.length, target.length))`.
4. **Keyword Hints:** Recognizes descriptive terms (`about`, `project`, `contact`, `home`, etc.).
5. **Tie-Breaking & Safe Fallback:** Prefers smaller distance, then `VALID_ROUTES` order. Unrecognizable paths such as `/zzzzzz`, `/a/b/c`, or `/x.php` produce no false suggestion and display the friendly route directory instead.

---

## 11. Service Worker & Offline Behaviour

- **Activation:** Offline support becomes available after visiting any page on the site while online and allowing `/sw.js` to finish installing.
- **Online:** Navigation requests use network-first, passing live HTTP `200` and `404` responses straight through without modification.
- **Offline:** Cached valid routes (`/`, `/about`, `/projects`, `/contact`) continue returning HTTP `200`. Any uncached/unknown path falls back to the cached `/404.html` constructed with an explicit **`status: 404`**.

---

## 12. Accessibility Implementation

- Single descriptive `<h1>` and logical `<h2>` hierarchy.
- `"Take me home"` and `"Go back"` navigation links appear before the interactive dabba in DOM order.
- Native `<button type="button">` elements for all three tiers, reset, sound toggle, language buttons, and mouse Easter egg; all interactive targets meet `>= 44×44px`.
- `aria-expanded`, `aria-disabled`, `aria-pressed`, and an `aria-live="polite"` region announce every tier unlock, lock warning, reset, language switch, and Easter egg discovery.
- Decorative background SVGs and floating elements are marked `aria-hidden="true"`.
- Full support for `prefers-reduced-motion: reduce`.

---

## 13. Testing Instructions & QA Checklist

Run the automated end-to-end verification suite (tests HTTP `200`/`404` via `fetch` and `curl.exe`, transfer budget `< 150 KB`, headless Chromium CDP flows, Levenshtein cases, XSS path safety, `360px` responsiveness, reduced motion, offline Service Worker `404`, and JS-disabled navigation):

```bash
node wrong-address-dabba-dev/run_qa.mjs
```

### Manual Post-Deployment Verification Checklist
- [ ] Run `curl -I` on `/`, `/about`, `/projects`, `/contact` -> confirm `200`.
- [ ] Run `curl -I` on `/abuot`, `/a/b/c`, `/x.php`, `/missing-page/` -> confirm `404`.
- [ ] Test `/%3Cscript%3Ealert(1)%3C/script%3E` in a browser -> confirm plain text on tag and zero console errors.
- [ ] Verify keyboard-only navigation (`Tab`, `Enter`, `Space`) through all 3 tiers and `"Pack it again"`.
- [ ] Verify **English**, **हिन्दी**, and **ಕನ್ನಡ** translations and session persistence.
- [ ] Verify sound starts **Off** and plays softly only after toggling **On**.
- [ ] Visit `/` online, switch browser DevTools Network to **Offline**, and navigate to `/offline-test` -> confirm custom 404 renders with status `404`.
- [ ] Run Lighthouse on mobile & desktop to verify Performance, Accessibility, and Best Practices scores.

---

## 14. Known Limitations

- **Language Review:** Hindi (`hi`) and Kannada (`kn`) translations were authored for natural phrasing and should be reviewed by fluent native speakers prior to production release.
- **Contact Form:** `/contact` is a purely static demonstration form; submitting it displays a local confirmation message without sending data to a backend.
- **Offline First Visit:** Offline 404 fallback requires at least one online visit so the browser can register and install `/sw.js`.
- **Browser History Back:** If a visitor opens an external link or types a URL directly in a fresh tab (or with a stripped `Referrer-Policy` header from an external origin), `"Go back"` intentionally routes safely to `/`.

---

## 15. Asset Credits & AI Disclosure

- **Illustrations & Audio:** All SVG artwork (`dabba.svg`, `bhaiya.svg`, `mouse.svg`, `favicon.svg`, `marigold.svg`, `receipt.svg`) and Web Audio synthesizer effects are original assets created for this project with zero external dependencies.
- **Font Stack:** Uses local system UI, serif, monospace, and OS Indic fonts with zero external font network requests.
- **AI Tool Disclosure & Attribution (Developer to Complete):**
  > *[Developer: Insert details of AI coding/design assistance used, human edits/reviews performed, and any additional asset attributions here before hackathon submission.]*
