# EXISTING PROJECT ANALYSIS — VYROBYTEX

> **Phase 1 Audit Report** — Complete technical, functional, and UI/UX inventory of the Vyrobytex web application.
>
> **Workspace Note:** The structural, page, component, API, and UI findings below capture the baseline architecture. Prior to resuming Phase 1, an earlier Phase 2 turn updated 12 foundation/shell files (`index.html`, `src/styles/tokens.css`, `src/styles/index.css`, `src/components/ui/Badge.tsx`, `src/components/ui/Button.css`, `src/components/ui/SectionHeading.css`, `src/components/layout/Navbar.tsx`, `src/components/layout/Navbar.css`, `src/components/layout/Footer.tsx`, `src/components/layout/Footer.css`, `src/components/layout/FloatingSocialContact.tsx`, `src/components/layout/FloatingSocialContact.css`) with Stitch design tokens and shell styling; all page components, section components, API endpoints, routes, SEO hooks, and `src/data/content.ts` remain unmodified.

---

## 1. Project Architecture

### Technology Stack
- **Framework:** React `^19.3.1` with TypeScript (`~7.0.2`) and `react-dom` `^19.3.1` (`M:\vyrobytex\VyroBytex\package.json`)
- **Build Tool & Dev Server:** Vite `^8.3.5` (`@vitejs/plugin-react` `^6.1.2`) with custom dev middleware (`apiDevServerPlugin`) in `vite.config.ts` that SSR-loads `/api/enquiry` and `/api/indexnow` locally during development
- **Routing:** `react-router-dom` `^7.18.5` (`BrowserRouter`, route-level `React.lazy` + `<Suspense fallback={null}>` in `src/App.tsx`)
- **Animations:** `gsap` `^3.15.0` (`ScrollTrigger` registered in `src/lib/gsap.ts`) + CSS transitions/keyframes
- **Icons:** `lucide-react` `^1.66.0` + inline brand SVGs (WhatsApp, Instagram)
- **Styling:** Vanilla CSS with CSS Custom Properties (`src/styles/tokens.css`, `src/styles/index.css`) and co-located component/page `.css` files (no Tailwind CSS in the active React codebase)
- **Typography:** Google Fonts loaded in `index.html`: `Syne` (500, 600, 700, 800) for display headings and `Plus Jakarta Sans` (300–700) for body copy, plus system monospace fallback
- **Hosting & Serverless:** Vercel (`vercel.json` SPA catch-all rewrite excluding `/api/*`, `robots.txt`, `sitemap.xml`, `*.txt`; serverless functions under `api/`)
- **Linter:** `oxlint` `^1.89.0`

### Directory Structure
```text
M:\vyrobytex\VyroBytex\
├── api\
│   ├── enquiry.ts                  # POST /api/enquiry — Lead capture & Resend email dispatch
│   └── indexnow.ts                 # GET/POST /api/indexnow — Bing/IndexNow SEO ping endpoint
├── docs\
│   ├── INTERNATIONAL_SEO_STRATEGY.md
│   └── SEO_IMPLEMENTATION_REPORT.md
├── public\
│   ├── 58b1e8e4a44c8a0cfe1600c4adaa19bf.txt  # IndexNow verification key file
│   ├── favicon.svg
│   ├── icons.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images\                     # og-image.jpg, projects/*.jpg, team/*.jpg & *.svg
├── scripts\
│   └── submit-indexnow.mjs         # CLI utility to submit URLs to IndexNow
├── src\
│   ├── App.tsx                     # Root Router, CursorProvider, lazy route definitions
│   ├── main.tsx                    # Entry point importing ./styles/index.css & App
│   ├── components\
│   │   ├── background\InteractiveBackground.tsx
│   │   ├── cursor\CustomCursor.{tsx,css}
│   │   ├── intro\CinematicIntro.{tsx,css}
│   │   ├── layout\{Layout.tsx,Navbar.tsx,Navbar.css,Footer.tsx,Footer.css,FloatingSocialContact.tsx,FloatingSocialContact.css,ScrollToTop.tsx}
│   │   ├── modal\LeadCaptureModal.{tsx,css}
│   │   ├── sections\{HeroSection,ServicesInteractive,SelectedWork,Differentiators,ProcessSection,TeamSection,FAQSection,ContactCTA}.{tsx,css}
│   │   └── ui\{Badge.tsx,Button.tsx,Button.css,SectionHeading.tsx,SectionHeading.css}
│   ├── context\{CursorContext.tsx,cursor-context-instance.ts}
│   ├── data\content.ts             # Central static CMS/data module (BRAND, SERVICES, PROJECTS, etc.)
│   ├── hooks\{useCursor.ts,usePageSEO.ts,useScrollReveal.ts}
│   ├── lib\{gsap.ts,introState.ts,routes.ts,seo.ts}
│   ├── pages\
│   │   ├── {HomePage,ServicesPage,WorkPage,ProjectDetailPage,AboutPage,ContactPage,NotFoundPage}.tsx + CSS
│   │   └── services\{WebsiteDevelopmentPage,CustomSoftwarePage,EcommerceDevelopmentPage,AiSolutionsPage}.tsx + ServiceDetailPage.css
│   ├── styles\{tokens.css,index.css}
│   └── types\index.ts
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```

### Routes & Navigation (`src/lib/routes.ts`, `src/App.tsx`)
All routes are rendered inside `<Layout />` (`<Outlet />`):

| Route | Constant | Page Component | Loading |
| :--- | :--- | :--- | :--- |
| `/` | `ROUTES.HOME` | `HomePage` | Eager |
| `/services` | `ROUTES.SERVICES` | `ServicesPage` | Lazy |
| `/services/website-development` | `ROUTES.SERVICES_WEB` | `WebsiteDevelopmentPage` | Lazy |
| `/services/custom-software` | `ROUTES.SERVICES_SOFTWARE` | `CustomSoftwarePage` | Lazy |
| `/services/ecommerce-development` | `ROUTES.SERVICES_ECOMMERCE` | `EcommerceDevelopmentPage` | Lazy |
| `/services/ai-solutions` | `ROUTES.SERVICES_AI` | `AiSolutionsPage` | Lazy |
| `/work` | `ROUTES.WORK` | `WorkPage` | Lazy |
| `/work/:id` | `ROUTES.WORK_DETAIL` | `ProjectDetailPage` | Lazy |
| `/about` | `ROUTES.ABOUT` | `AboutPage` | Lazy |
| `/contact` | `ROUTES.CONTACT` | `ContactPage` | Lazy |
| `*` | — | `NotFoundPage` | Lazy |

Primary navigation (`NAV_ITEMS` in `src/lib/routes.ts`):
- **Desktop Header (`Navbar`):** Wordmark (`VYROBYTEX` + orange dot -> `/`), 4 `NavLink` items (`Work`, `Services`, `About`, `Contact`), primary CTA button (`Let's Talk` -> `/contact`).
- **Mobile Drawer (`Navbar`):** Includes `Home` + the 4 `NAV_ITEMS`, full-width `Let's Talk` CTA, and founder credit.
- **Footer (`Footer`):** Brand summary column, `Navigation` links (5), `Capabilities` links (all 6 `SERVICES` titles linking to `/services`), `Get in Touch` (WhatsApp, Instagram, Email, availability, `Start a Project ->`), copyright bar, and `Back to top` button.
- **Floating Quick-Contact Dock (`FloatingSocialContact`):** Persistent bottom-right pill with `WhatsApp` and `Instagram` external links.

---

## 2. Page Inventory

1. **`HomePage` (`src/pages/HomePage.tsx`)**
   - **SEO:** Organization + WebSite JSON-LD graph; canonical `/`.
   - **Sections (top to bottom):**
     1. `HeroSection`: Availability badge with pulsing green dot, founder badge, display `<h1>` with rotated burnt-orange highlight pill (`Business Forward.`), subheadline, primary/secondary CTAs (`Explore Our Work` -> `/work`, `Start a Project` -> `/contact`), 5 capability pills, 4-column editorial value strip (`Bespoke Architecture`, `High Performance`, `Practical AI`, `Direct Partnership`).
     2. `ServicesInteractive`: 6 services (`Website Development`, `E-commerce Solutions`, `Software Development`, `AI Solutions`, `Cloud Technology Solutions`, `Maintenance & Support`). Desktop (`>= 1024px`) shows editorial rows with outlined alternating titles, hover floating preview image, and click-to-expand accordion with offerings, deliverables, and `Explore In Detail` link (`/services#<id>`). Mobile/Tablet (`< 1024px`) shows stacked cards with chips and collapsible drawer.
     3. `SelectedWork`: 3 alternating 2-column project cards (`Aura Studio`, `Nexus Core Analytics`, `Kroma AI Suite`) linking to `/work/:id`, plus `Explore Complete Portfolio & Showcase` CTA (`/work`).
     4. `Differentiators`: 5-card grid (`Business-Specific Solutions`, `Thoughtful Design & Development`, `Clear Project Scope & Pricing`, `Initial Design Previews`, `Optional Post-Launch Support`).
     5. `ProcessSection`: 4-step delivery grid (`01 Discover`, `02 Design`, `03 Develop`, `04 Launch`) with key activities.
     6. `TeamSection` (`variant="compact"`): 5 team member cards in exact order (`01 Navin Chaudhary`, `02 Ms. Mayuri Kumari`, `03 Brijesh Chaudhary`, `04 Man Chaudhari`, `05 Dixit Patel`) with 4:5 portraits, fallback initials on image error, and external Portfolio / Instagram buttons where configured.
     7. `ContactCTA`: Closing banner (`Have an Idea? Let's Build It.`) with `Let's Talk` (`/contact`), `WhatsApp Direct`, and email actions.

2. **`ServicesPage` (`src/pages/ServicesPage.tsx`)**
   - **SEO:** BreadcrumbList + ItemList (Service) + FAQPage JSON-LD; canonical `/services`.
   - **Structure:** Hero header -> 6 full-width `service-detail-card` blocks (anchored by `#<service.id>`, showing number/tag, title, description, core offering chips, problems solved, who benefits, deliverables sidebar, capabilities list, and CTAs linking either to dedicated deep-dive pages or `/contact`) -> `FAQSection` (9 FAQs in accordion) -> `ContactCTA`.

3. **Dedicated Service Detail Pages (`src/pages/services/`)**
   - `WebsiteDevelopmentPage.tsx` (`/services/website-development`)
   - `CustomSoftwarePage.tsx` (`/services/custom-software`)
   - `EcommerceDevelopmentPage.tsx` (`/services/ecommerce-development`)
   - `AiSolutionsPage.tsx` (`/services/ai-solutions`)
   - **Shared Layout (`ServiceDetailPage.css`):** Breadcrumbs (`Home / Services / <Service>`) -> Badges + `market-pill` (`US • UK • Canada • Australia & Global`) -> Hero title/desc + tech pills + 2 action buttons -> Before/After comparison grid (`comparison-card.pain` vs `.gain`) -> 4 concrete `scenario-card` blocks -> 4-step sprint process grid + pricing/communication guarantee note -> (On `WebsiteDevelopmentPage`: International Collaboration banner) -> `case-study-callout` linking to `/work/:id` or `/work` -> 4 buyer-focused FAQ boxes -> 3 `related-service-card` cross-links -> `ContactCTA`.

4. **`WorkPage` (`src/pages/WorkPage.tsx`)**
   - **SEO:** BreadcrumbList JSON-LD; canonical `/work`.
   - **Structure:** Hero header -> `work-disclaimer-box` (Honest Portfolio Standard) -> Interactive category tab filter (`All`, `E-commerce`, `Software Development`, `AI Solutions`) -> Filtered `work-card-expanded` grid with links to `/work/:id` and `/contact` -> `ContactCTA`.

5. **`ProjectDetailPage` (`src/pages/ProjectDetailPage.tsx`)**
   - **SEO:** BreadcrumbList + CreativeWork JSON-LD; canonical `/work/:id`. Redirects unknown `:id` via `<Navigate to="/work" replace />`.
   - **Structure:** Back link (`/work`) -> Concept badge + category + year + title + summary -> Full-width showcase image -> 2-column narrative & sticky spec sidebar (`Concept Background & Objective`, `The Challenge`, `Engineering & Architectural Solution`, `Architecture & Code Highlights`, `Key Interaction Design Features`; sidebar: Project Type, Project Context, Tech Stack badges, Tags, `Commission Similar Build` -> `/contact`, and category-matched service page button) -> `ContactCTA`.

6. **`AboutPage` (`src/pages/AboutPage.tsx`)**
   - **SEO:** BreadcrumbList + Organization JSON-LD; canonical `/about`.
   - **Structure:** Hero header -> 2-column Brand Introduction & Founder Biography card + `Our Delivery Ethos` card -> `TeamSection` (`variant="full"`, `#team`) -> `WorkingPrinciples` 5-card grid -> `Work Process` 4-step grid -> `ContactCTA`.

7. **`ContactPage` (`src/pages/ContactPage.tsx`)**
   - **SEO:** BreadcrumbList + Organization JSON-LD; canonical `/contact`.
   - **Structure:** Hero header -> 2-column grid:
     - Left: 5 `contact-method-card` blocks (WhatsApp Direct, Direct Phone Call, Official Business Email, Instagram Profile `@vyrobytex`, Project Review Status).
     - Right: `Direct Discovery Form` with inputs (`name*`, `email*`, `company`, `service`, `budget`, `message*`), `Send Enquiry via Email` (`mailto:` launcher), and `Send Enquiry via WhatsApp` (`wa.me` launcher), plus feedback banner and Direct Transmission disclosure.

8. **`NotFoundPage` (`src/pages/NotFoundPage.tsx`)**
   - **SEO:** `robots="noindex, nofollow"`.
   - **Structure:** Centered 404 message with `Return to Homepage` (`/`) and `Explore Services` (`/services`) buttons.

---

## 3. Component Inventory

### Global Shell & Overlays (Mounted in `Layout.tsx`)
- `CinematicIntro` (`src/components/intro/CinematicIntro.tsx`): Full-screen 4-scene intro overlay (~5.3s timeline, progress bar, Skip Intro, Enter Vyrobytex CTA, Escape/Enter keyboard support, `prefers-reduced-motion` fast-exit). Controlled via in-memory `hasSeenIntroSession` in `src/lib/introState.ts`; fires `vyro:intro-completed` custom event on exit.
- `ScrollToTop` (`src/components/layout/ScrollToTop.tsx`): Resets scroll position on `pathname` change.
- `CustomCursor` (`src/components/cursor/CustomCursor.tsx`): Desktop-only (`pointer: coarse` / touch / reduced-motion disabled) dual-element cursor (`dot` + lerped `follower`) reacting to `CursorContext` modes (`default`, `pointer`, `explore`, `view`, `drag`, `hidden`) and hiding over inputs.
- `InteractiveBackground` (`src/components/background/InteractiveBackground.tsx`): Fixed full-viewport `<canvas>` rendering a radial gradient halo + 18–30 micro-particles following pointer (disabled on coarse pointers & reduced motion).
- `Navbar` (`src/components/layout/Navbar.tsx`): Fixed header transitioning to blurred glass surface on `scrollY > 24`, desktop nav, CTA button, and accessible mobile drawer with Escape close & body scroll lock.
- `FloatingSocialContact` (`src/components/layout/FloatingSocialContact.tsx`): Fixed bottom-right dock with WhatsApp and Instagram links (collapses text labels below `640px`).
- `Footer` (`src/components/layout/Footer.tsx`): 4-column footer + copyright + smooth scroll-to-top button.
- `LeadCaptureModal` (`src/components/modal/LeadCaptureModal.tsx`): Timed lead-capture popup (opens 15s after `vyro:intro-completed` or mount if intro already seen, tracked via `sessionStorage`). Includes focus trap, Escape close, honeypot field (`hp_company_website`), client validation, `POST /api/enquiry` submission, loading/error states, and a bottom-right success toast (`5s` auto-dismiss).

### Reusable UI Primitives (`src/components/ui/`)
- `Button` (`Button.tsx`): Supports `variant` (`primary`, `secondary`, `warm`, `ghost`), `size` (`sm`, `md`, `lg`), polymorphic rendering (`<Link>` when `to` prop, `<a>` when `href` prop, `<button>` otherwise), icon positioning (`left`, `right`, `up-right`), and cursor mode hooks.
- `Badge` (`Badge.tsx`): Variants `default`, `orange`, `outline`, `concept` (renders pill with orange dot for `concept`).
- `SectionHeading` (`SectionHeading.tsx`): Label + optional badge + `<h2>` title + optional subtitle, `left` or `center` aligned.

### Page Section Components (`src/components/sections/`)
- `HeroSection`, `ServicesInteractive`, `SelectedWork`, `Differentiators`, `ProcessSection`, `TeamSection`, `FAQSection`, `ContactCTA`.

---

## 4. API & Backend Inventory

| Endpoint | File | Methods | Auth / Protection | External Integrations |
| :--- | :--- | :--- | :--- | :--- |
| `/api/enquiry` | `api/enquiry.ts` | `POST`, `OPTIONS` | Honeypot field (`hp_company_website`), in-memory per-IP rate limit (5 req / 15 min), HTML escaping, field validation (`fullName`, `mobile`, `email`, `service`) | Resend API (`https://api.resend.com/emails`) using `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `EMAIL_FROM` |
| `/api/indexnow` | `api/indexnow.ts` | `GET`, `POST`, `OPTIONS` | `GET` public status; `POST` requires `Authorization: Bearer <INDEXNOW_SECRET>` with `crypto.timingSafeEqual`, 64 KB payload cap, max 100 URLs, strict HTTPS + canonical host (`vyro-bytex.vercel.app`) validation | IndexNow (`https://api.indexnow.org/IndexNow`, `https://www.bing.com/indexnow`) |

**Database Connections:** None. All website copy, services, projects, team members, and FAQs are statically typed in `src/data/content.ts`. Session flags (`vyro_lead_modal_dismissed`, `vyro_lead_modal_submitted`, `vyro_lead_timer_started_at`) live in `sessionStorage`; intro state lives in memory (`src/lib/introState.ts`).

**Authentication & Authorization:** No user login or session auth on the public site. Only `/api/indexnow` `POST` uses Bearer token authentication (`INDEXNOW_SECRET`).

---

## 5. Functional Behavior, Forms, Validations & Business Logic

1. **Lead Capture Modal (`LeadCaptureModal.tsx` -> `POST /api/enquiry`)**
   - Triggers 15,000 ms after intro finishes (`vyro:intro-completed`), unless `vyro_lead_modal_dismissed === 'true'` or `vyro_lead_modal_submitted === 'true'` in `sessionStorage`.
   - Backdrop clicks are intentionally ignored to avoid accidental dismissal; closes via `X` button or `Escape`.
   - Client validation rules (mirrored server-side in `api/enquiry.ts`):
     - `fullName`: required, `>= 2` chars (server: `2–100` chars).
     - `mobile`: required, regex `/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,16}$/`.
     - `email`: required, regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` (server: `<= 120` chars).
     - `service`: must be one of `['Website Development', 'E-commerce Solutions', 'Software Development', 'AI Solutions', 'Other']`.
   - On `200 { success: true }`: sets `vyro_lead_modal_submitted`, closes modal, displays 5s toast.
   - On `503 CONFIG_REQUIRED` or network/validation error: preserves form inputs and displays inline error banner.

2. **Contact Page Discovery Form (`ContactPage.tsx`)**
   - Does **not** call `/api/enquiry`; intentionally provides client-side direct transmission:
     - `Send Enquiry via Email` (`onSubmit`): validates `name`, `email`, `message` (via `alert()`), constructs `mailto:chaudharynax27@gmail.com?...`, updates `window.location.href`, and renders `feedbackNotice`.
     - `Send Enquiry via WhatsApp` (`onClick`): validates `name` and `message` (via `alert()`), opens `https://wa.me/918155952384?text=...` in a new tab, and renders `feedbackNotice`.

3. **Interactive UI Logic**
   - `ServicesInteractive`: Desktop hover preview (`floating-service-preview`) clamped to viewport bounds (`>= 1024px`); desktop accordion (`expandedId`) and mobile accordion (`mobileExpandedId`) toggle independently.
   - `WorkPage`: Tab-based category filter (`All`, `E-commerce`, `Software Development`, `AI Solutions`).
   - `FAQSection`: Multi-open accordion dictionary (`openIds`), initialized with `'services-overview': true`.
   - `TeamSection`: Image `onError` fallback rendering member initials (`NAVIN CHAUDHARY` -> `NC`, etc.).
   - `usePageSEO`: Mutates `<title>`, `<meta name/property>`, `<link rel="canonical">`, and `<script id="vyrobytex-jsonld">` on route transitions.

---

## 6. State Management & Responsive Behavior

- **State Management:** Local React `useState`/`useRef` per component + `CursorContext` (`src/context/CursorContext.tsx`) + module-level `hasSeenIntroSession` (`src/lib/introState.ts`) + `sessionStorage` for lead modal lifecycle.
- **Responsive Breakpoints Observed in CSS:**
  - `380px` / `480px`: Brand wordmark sizing, hero headline & CTA full-width stacking, single-column hero metrics strip, wrapped button text.
  - `640px`: Contact form 2-column rows; below `640px` `FloatingSocialContact` hides text labels (`WhatsApp`, `Instagram`), footer adds `5.5rem` bottom padding to clear the floating dock, and `LeadCaptureModal` becomes a bottom sheet.
  - `768px`: Hero metrics 4-column grid, footer bottom row layout, case-study callout horizontal flex, `useScrollReveal` mobile/desktop animation split (`767px` / `768px`).
  - `840px`–`1199px`: `TeamSection` 6-column centered 3+2 row layout (`1200px+` uses 5 equal columns; `640px–839px` uses 2 columns with centered 5th card).
  - `860px` / `900px` / `960px` / `992px`: `Navbar` switches from hamburger drawer to desktop nav at `900px`; `ServiceDetailPage` grids switch at `860px`/`900px`; `SelectedWork` alternating cards switch at `960px`; `ContactPage` 2-column grid switches at `992px`.
  - `1024px`: `ServicesInteractive` switches between mobile stacked cards (`< 1024px`) and desktop editorial rows + floating hover preview (`>= 1024px`).

---

## 7. Critical Dependencies & Files That Must Remain Untouched

### Critical Runtime & SEO Dependencies
- `src/data/content.ts` (brand contact details, team member sequence, services, projects, differentiators, working principles, process steps, FAQs)
- `src/lib/routes.ts` & `src/App.tsx` (all 11 route paths, including `/services/*` and `/work/:id`, which are indexed in `sitemap.xml` and `api/indexnow.ts`)
- `src/hooks/usePageSEO.ts` & `src/lib/seo.ts` (JSON-LD schemas, canonical tags, OpenGraph/Twitter metadata)
- `api/enquiry.ts` & `api/indexnow.ts` (exact payload contract, `ALLOWED_SERVICES`, validation rules, Resend integration, Bearer auth)
- `LeadCaptureModal.tsx` session keys (`vyro_lead_modal_dismissed`, `vyro_lead_modal_submitted`, `vyro_lead_timer_started_at`) and `vyro:intro-completed` event contract (`src/lib/introState.ts`)
- `index.html` verification meta tags (`google-site-verification`, `msvalidate.01`) and `public/58b1e8e4a44c8a0cfe1600c4adaa19bf.txt`

### Files That Must Remain Untouched During UI Redesign
- `api/enquiry.ts`
- `api/indexnow.ts`
- `scripts/submit-indexnow.mjs`
- `vercel.json`
- `vite.config.ts`
- `package.json` & `package-lock.json`
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
- `public/robots.txt`, `public/sitemap.xml`, `public/58b1e8e4a44c8a0cfe1600c4adaa19bf.txt`
- `src/types/index.ts` & `src/data/content.ts` (preserve data/business copy & workflows)
- `src/lib/routes.ts`, `src/lib/seo.ts`, `src/lib/introState.ts`
- `src/hooks/usePageSEO.ts`

---

## 8. UI Redesign Opportunities (Observed Defects & UX Improvements)

1. **Leftover Dark-Theme Contrast Bugs on Light Surfaces:**
   - `--color-warm-ivory` (`#E6D5BD`) is used directly as text/bullet color against `#FFFFFF` / `#F7F5F0` backgrounds in `ServicesInteractive.tsx` (lines 247, 271), `ServicesPage.tsx` (lines 118, 161, 184, 220), `WorkPage.tsx` (lines 77, 149), `ProjectDetailPage.tsx` (lines 74, 178), `AboutPage.tsx` (lines 109, 144), and `ContactPage.tsx` (lines 321, 476) — causing low-contrast light-beige text on white.
   - Translucent white backgrounds (`rgba(255, 255, 255, 0.04)` / `0.02`) appear on white cards in `ServicesPage.tsx`, `Footer.css`, and `ServiceDetailPage.css` (`.tech-pill`, `.comparison-card.pain`, `.scenario-outcome`), making chip/box surfaces invisible on light mode.
   - Undefined CSS variable `--bg-tertiary` is referenced in `TeamSection.css` (line 270) for `.team-instagram-btn`.
   - `<meta name="theme-color" content="#101010" />` in `index.html` does not match the light theme canvas.

2. **Consistent Design System & Visual Hierarchy:**
   - Replace hardcoded inline `style={{ ... }}` blocks across `ServicesPage.tsx`, `WorkPage.tsx`, `ProjectDetailPage.tsx`, `AboutPage.tsx`, and `ContactPage.tsx` with unified design tokens and reusable components.
   - Align `ContactPage.tsx` validation feedback (currently native `alert()`) with inline field-level error states matching `LeadCaptureModal.tsx`.
   - Unify `FAQSection` (used on `/services`) and the static 2-column FAQ cards on the 4 `/services/*` detail pages.

3. **Navigation & Wayfinding Improvements:**
   - In `Footer.tsx`, the 6 `Capabilities` links all route to `/services` instead of linking the 4 core services directly to their dedicated detail pages (`/services/website-development`, etc.) and the remaining 2 to `/services#cloud-solutions` / `/services#maintenance-support`.
   - Add active dropdown or clear sub-navigation cue for the 4 dedicated service detail pages from `/services` and navbar/mobile drawer if desired without removing existing links.

4. **Card & Showcase Polish:**
   - Differentiate `SelectedWork` and `WorkPage` project cards with cleaner surface layering, consistent badge placement, and crisp typography hierarchy.
   - Refine `ServicesInteractive` mobile vs. desktop parity so tablet (`768px–1023px`) gets an intentional 2-column grid instead of a single narrow mobile stack.
   - Ensure `HeroSection` includes a stronger visual anchor / studio snapshot balance on desktop rather than a single left-aligned text block.
