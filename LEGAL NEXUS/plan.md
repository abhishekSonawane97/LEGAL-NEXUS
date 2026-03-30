# 📋 LEGAL NEXUS — Development Plan

> **Project:** Legal Nexus — High-Conversion Lead Generation Website  
> **Client:** Legal Firm (Kiran Kumar Hedge — Lead Advocate & Consultant, Bangalore)  
> **Stack:** HTML + CSS + Vanilla JavaScript (No Frameworks)  
> **Created:** 2026-03-28  

---

## 🎯 Project Overview

Legal Nexus is a **client-conversion engine** for a law firm based in Bangalore. The primary goal is to generate direct client inquiries (calls, WhatsApp, form submissions) by building trust, establishing authority, and converting visitors into leads within **30–60 seconds**.

### Core Strategy
- Remove friction at every step
- Show authority quickly (within 5 seconds)
- Provide instant contact options on every page
- Every screen must answer: **"How do I contact them right now?"**

### Success Metrics
- Calls per day
- Form submissions per day
- WhatsApp inquiries

---

## 🎨 Design System

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| **Primary** | `#0B1F3A` | Deep Navy — trust, authority, backgrounds |
| **Secondary** | `#FFFFFF` | Clean White — clarity, simplicity |
| **Accent** | `#C9A14A` | Gold — premium feel, CTAs, highlights |
| **Light BG** | `#F7F9FC` | Soft grey — section separation |
| **Text** | `#1A1A1A` | Body text |
| **Border** | `#EEEEEE` | Subtle borders |

### Typography
| Element | Style |
|---------|-------|
| **Headings** | Serif (Georgia / Playfair Display) — Bold, spaced, authoritative |
| **Body** | Sans-serif (system font / Inter) — Clean, readable |
| **Line Height** | 1.6–1.8 (comfortable reading) |

### Spacing System
| Element | Desktop | Mobile |
|---------|---------|--------|
| Section Padding | 80px | 40–50px |
| Container Width | 1200px max | 100% with padding |
| Component Gap | 24px | 16px |

### Component Styles
- **Cards:** White bg, subtle shadow, rounded corners (8px), hover lift + gold border
- **Buttons:** Gold bg (#C9A14A), white text, 12px 24px padding, border-radius 6px, hover scale(1.05)
- **Inputs:** Full width, 14px padding, 1px solid #ddd, focus → gold border + subtle glow

### Animation System (Subtle & Professional)
| Effect | Details |
|--------|---------|
| **Scroll Reveal** | Fade-in + translateY(20px → 0), 0.6s ease, via IntersectionObserver |
| **Stagger** | Sequential card/item reveals with ~100-150ms delays |
| **Button Hover** | scale(1.05), color darken |
| **Button Pulse** | Gentle scale 1→1.05→1 loop on final CTAs (every 3-4s) |
| **Navbar** | Shadow appears on scroll |
| **Count-up** | Numbers animate from 0 → target in ~1.5s |

---

## 🗂️ File & Folder Structure

```
LEGAL NEXUS/
├── index.html                  # Homepage
├── services.html               # Services page
├── about.html                  # About page
├── contact.html                # Contact / Lead capture page
├── faq.html                    # FAQ page
├── experience.html             # Case highlights / Experience page
├── blog.html                   # Blog listing page
├── blog-detail.html            # Blog article template
├── css/
│   ├── global.css              # Design system: variables, reset, typography, utilities
│   ├── components.css          # Reusable components: buttons, cards, navbar, footer, CTA strips
│   ├── home.css                # Homepage-specific styles
│   ├── services.css            # Services page styles
│   ├── about.css               # About page styles
│   ├── contact.css             # Contact page styles
│   ├── faq.css                 # FAQ page styles
│   ├── experience.css          # Experience page styles
│   └── blog.css                # Blog listing + detail styles
├── js/
│   ├── main.js                 # Global JS: navbar, scroll reveal, smooth scroll, mobile menu
│   ├── contact-form.js         # EmailJS form submission logic
│   ├── faq.js                  # Accordion logic
│   ├── counter.js              # Count-up animation
│   └── testimonial-slider.js   # Optional testimonial carousel
├── images/                     # All images (generated via AI tool)
│   ├── hero-home.webp
│   ├── hero-services.webp
│   ├── hero-about.webp
│   ├── about-office.webp
│   ├── founder.webp
│   ├── service-civil.webp
│   ├── service-criminal.webp
│   ├── service-property.webp
│   └── service-corporate.webp
├── plan.md                     # This development plan
└── project-requirement.md      # Original project requirements
```

---

## 📄 Pages & Sections Breakdown

### Page 1: 🏠 Homepage (`index.html`) — MOST IMPORTANT
**Purpose:** First impression → Build trust in 5 seconds → Push to contact

| # | Section | Background | Key Content | Animation |
|---|---------|-----------|-------------|-----------|
| 1 | **Navbar** (sticky) | White + shadow on scroll | Logo, Nav links, "Call Now" CTA | Shadow fade on scroll |
| 2 | **Hero** (90vh) | Dark navy gradient + blurred bg image | Headline, subtext, [Call Now] + [Request Consultation], micro-trust line | Headline fade+slide up, buttons delayed |
| 3 | **Trust Bar** | White | 4 stats: 12+ Years, 500+ Cases, Trusted Experts, Client-Focused | Sequential fade-in + count-up |
| 4 | **Services Preview** | Light grey (#F7F9FC) | 2x2 grid of service cards with icons | Staggered slide-up |
| 5 | **About Preview** | White | Left image + Right text intro, "Learn More" CTA | Image from left, text from right |
| 6 | **Why Choose Us** | Navy (#0B1F3A) | 4 bullet points with gold icons | Each bullet fades in |
| 7 | **Testimonials** | White | 2–3 client review cards | Fade-in, optional slider |
| 8 | **Final CTA** | Gold (#C9A14A) | "Need legal help today?" + Call Now button | Subtle pulse on button |
| 9 | **Contact Preview** | Light grey | Left: address/phone/hours, Right: Google Map iframe | Map fade-in |
| 10 | **Footer** | Navy (#0B1F3A) | Logo+tagline, quick links, contact info, social icons | — |

---

### Page 2: ⚖️ Services (`services.html`)
**Purpose:** Turn interest → Contact | Clarity + Relevance + Fast CTA

| # | Section | Background | Key Content | Animation |
|---|---------|-----------|-------------|-----------|
| 1 | **Hero** (50-60vh) | Soft white→grey gradient | "Legal Solutions Tailored to Your Needs", [Call Now] | Gentle fade cascade |
| 2 | **Services Grid** | White | 3-col grid: Civil, Criminal, Property, Corporate, Cheque Bounce, Arbitration, Insurance | Staggered card appearances |
| 3 | **Detailed Sections** | #F7F9FC | Alternating left-text/right-image per service with bullets + CTA | Text slide + image fade, alternating |
| 4 | **Why Clients Trust Us** | Navy | 4 trust points with gold icons | Fade-in stagger |
| 5 | **Testimonial** | White | Single centered quote with gold quote icon | Fade + slight zoom |
| 6 | **Final CTA** | Gold | "Let's discuss your legal matter today" + [Call] [WhatsApp] | Button pulse |
| 7 | **Footer** | Navy | Reuse global footer | — |

**Services List:**
1. Civil Law — Property disputes, contracts, civil litigation
2. Criminal Law — Criminal defence, bail, legal representation
3. Property Law — Property disputes, registration, ownership
4. Corporate Law — Business compliance, agreements, disputes
5. Cheque Bounce Cases — Legal notice, complaint filing
6. Arbitration — Alternative dispute resolution
7. Insurance Claims — Claim disputes, settlements

---

### Page 3: 👤 About (`about.html`)
**Purpose:** Build deep trust + authority

| # | Section | Background | Key Content | Animation |
|---|---------|-----------|-------------|-----------|
| 1 | **Hero** (60vh) | Light gradient (#F7F9FC→white) | "About Legal Nexus" + gold underline | Fade+slide, gold line expands |
| 2 | **Intro** | White | Left: professional image, Right: "Who We Are" text | Image from left, text from right |
| 3 | **Story** | #F7F9FC | "Our Journey" — centered, max 800px, storytelling | Staggered paragraph fade |
| 4 | **Founder** | White | Left: portrait, Right: Name (Kiran Kumar Hedge), role, description, signature quote | Image fade, text slide, signature last |
| 5 | **Credentials** | Navy | 3–4 stat columns with gold icons | Fade+slide, icon glow on hover |
| 6 | **Values** | #F7F9FC | 2-col grid: Integrity, Transparency, Client-first, Excellence | Fade + scale 0.95→1 |
| 7 | **Testimonial** | White | Single large centered quote with gold icon | Fade + slight zoom |
| 8 | **Final CTA** | Gold | "Let us help you with your legal needs" + [Call Now] | Pulse on button |
| 9 | **Footer** | Navy | Reuse global footer | — |

---

### Page 4: 📞 Contact (`contact.html`) — MONEY PAGE
**Purpose:** Maximum lead capture | User contacts within 10–30 seconds

| # | Section | Background | Key Content | Animation |
|---|---------|-----------|-------------|-----------|
| 1 | **Hero** (50vh) | Clean white/light gradient | "Get Legal Help Today", [Call Now] + [WhatsApp], "No obligation consultation" | Title fade, buttons slide up delayed |
| 2 | **Contact Methods** | #F7F9FC | 3 cards: Call / WhatsApp / Form — each with icon, title, description, action button | Staggered fade + scale |
| 3 | **Form Section** | White | Centered form (max 500px): Name, Phone, Message fields, "Request Consultation" button, success message | Form fade, fields appear sequentially |
| 4 | **Location + Map** | #F7F9FC | Left: address/phone/hours, Right: Google Map iframe | Map fade, text slide |
| 5 | **Urgency Strip** | Navy | "Facing a legal issue? Get expert help today." + Call Now | Button pulse, text fade |
| 6 | **Footer** | Navy | Reuse global footer | — |

**Form Integration:** EmailJS (client-side email sending, no backend required)

---

### Page 5: ❓ FAQ (`faq.html`)
**Purpose:** Remove doubts → Increase conversion

| # | Section | Background | Key Content | Animation |
|---|---------|-----------|-------------|-----------|
| 1 | **Hero** (40-50vh) | Light gradient | "Frequently Asked Questions" | Fade + slide |
| 2 | **Accordion List** | White | 7 FAQ items with expand/collapse (centered, max 800px) | Item hover glow, smooth expand |
| 3 | **Quick Help Strip** | #F7F9FC | "Still have questions?" + [Call Now] | Fade-in |
| 4 | **Final CTA** | Gold | "Get clarity on your legal matter today" + [Call] [WhatsApp] | Button pulse |
| 5 | **Footer** | Navy | Reuse global footer | — |

**FAQ Content:**
1. How can I contact you?
2. Do you offer consultation?
3. What types of cases do you handle?
4. How much does consultation cost?
5. How long does a case take?
6. Do I need to visit the office?
7. How do I get started?

---

### Page 6: 🏆 Experience (`experience.html`)
**Purpose:** Build authority → Remove doubt → Trigger action

| # | Section | Background | Key Content | Animation |
|---|---------|-----------|-------------|-----------|
| 1 | **Hero** | Soft gradient | "Our Experience & Case Highlights" | Slow fade cascade |
| 2 | **Stats Snapshot** | White | 4 columns with count-up numbers | Count-up + stagger fade |
| 3 | **Case Categories** | #F7F9FC | Alternating sections: Civil, Criminal, Property, Corporate — each with description, scenarios, approach, CTA | Alternate slide directions |
| 4 | **Approach** | #F7F9FC | 4-step horizontal flow: Understand → Analyze → Strategize → Execute | Sequential steps, connecting line draws |
| 5 | **Trust Section** | Navy | "Why Experience Matters" + 3 points | Slow text fade |
| 6 | **Testimonial** | White | Single quote with gold mark | Fade + zoom |
| 7 | **Final CTA** | Gold | "Let's discuss your legal matter" + [Call] [WhatsApp] | Button pulse |
| 8 | **Footer** | Navy | Reuse global footer | — |

---

### Page 7: ✍️ Blog Listing (`blog.html`)
**Purpose:** Attract organic traffic → Educate → Convert

| # | Section | Background | Key Content | Animation |
|---|---------|-----------|-------------|-----------|
| 1 | **Hero** | White | "Legal Insights & Guidance" | Soft fade |
| 2 | **Blog Grid** | #F7F9FC | 3-col card grid with title, description, "Read More →" | Staggered card appearance |
| 3 | **Footer** | Navy | Reuse global footer | — |

### Page 8: 📄 Blog Detail (`blog-detail.html`)
**Purpose:** Build trust through educational content

| # | Section | Background | Key Content | Animation |
|---|---------|-----------|-------------|-----------|
| 1 | **Article** | White | Narrow reading width (700-800px), serif title, clean body text | Content fade |
| 2 | **Inline CTA** | Light bg | "Need help with a similar issue?" + [Call Now] | Subtle fade-in |
| 3 | **End CTA** | White | "Still unsure? Speak with our legal expert" + [Call] [WhatsApp] | Buttons delayed |
| 4 | **Footer** | Navy | Reuse global footer | — |

---

## 📱 Mobile Experience (Critical)

### Sticky Bottom Bar (All Pages)
```
[📞 Call Now]  [💬 WhatsApp]
```
- Always visible at bottom of screen
- Full-width buttons, thumb-friendly sizing
- z-index above all content

### Mobile Navigation
- Hamburger menu icon
- Slide-in panel from right
- Smooth open/close transition

### Mobile Layout Rules
- All grids → single column
- Larger buttons (min 48px touch targets)
- Reduced text / shorter paragraphs
- Image always above text
- Faster animations (0.4s instead of 0.6s)

---

## ⚙️ JavaScript Features

| Feature | File | Details |
|---------|------|---------|
| **Scroll Reveal** | `main.js` | IntersectionObserver triggers `.visible` class at 20% viewport entry |
| **Navbar Shadow** | `main.js` | Add shadow class on `window.scrollY > 50` |
| **Mobile Menu** | `main.js` | Toggle slide-in menu, close on link click or outside click |
| **Smooth Scroll** | `main.js` | `scroll-behavior: smooth` + anchor click handlers |
| **Contact Form** | `contact-form.js` | EmailJS integration, validation, success message |
| **FAQ Accordion** | `faq.js` | Toggle open/close, only-one-open logic, icon rotation |
| **Count-up** | `counter.js` | Animate numbers from 0 → target on scroll-enter, 1.5s duration |
| **Testimonial Slider** | `testimonial-slider.js` | Optional auto-sliding carousel |

---

## 🔧 Core Conversion Elements (Every Page)

- ✅ Sticky "Call Now" button in navbar
- ✅ Floating WhatsApp button
- ✅ Mobile sticky bottom bar [Call] [WhatsApp]
- ✅ Fast-loading pages (no frameworks, minimal dependencies)
- ✅ Minimal form (only 3 fields)
- ✅ Clear, jargon-free messaging
- ✅ CTA in every section

---

## 🚀 Development Phases

### Phase 1: Foundation (Global System)
**Files:** `css/global.css`, `css/components.css`, `js/main.js`

| Task | Description |
|------|-------------|
| 1.1 | Create CSS reset + custom properties (variables for all design tokens) |
| 1.2 | Set up typography system (Google Fonts: Playfair Display + Inter) |
| 1.3 | Create spacing utilities and container classes |
| 1.4 | Build Navbar component (sticky, shadow on scroll, mobile hamburger) |
| 1.5 | Build Footer component (navy bg, 4-column grid layout) |
| 1.6 | Build Button variants (primary gold, secondary outline, dark) |
| 1.7 | Build Card component (shadow, hover effects, gold border highlight) |
| 1.8 | Build CTA Section component (gold bg + navy bg variants) |
| 1.9 | Build Trust Bar component (stats row with icons) |
| 1.10 | Implement scroll reveal animation system (IntersectionObserver) |
| 1.11 | Implement smooth scroll |
| 1.12 | Build mobile sticky bottom bar [Call] [WhatsApp] |
| 1.13 | Generate all required images using AI image generation tool |

### Phase 2: Homepage
**Files:** `index.html`, `css/home.css`

| Task | Description |
|------|-------------|
| 2.1 | Build Hero section (gradient overlay, headline, CTAs, micro-trust line) |
| 2.2 | Build Trust Bar section (4 stat items with icons) |
| 2.3 | Build Services Preview (2x2 grid with service cards) |
| 2.4 | Build About Preview (split layout: image + text) |
| 2.5 | Build Why Choose Us section (navy bg, gold icons, bullet points) |
| 2.6 | Build Testimonials section (2–3 review cards) |
| 2.7 | Build Final CTA section (gold bg, pulse button) |
| 2.8 | Build Contact Preview (address + map iframe) |
| 2.9 | Assemble full page with navbar + footer |
| 2.10 | Test all animations and responsive breakpoints |

### Phase 3: Services Page
**Files:** `services.html`, `css/services.css`

| Task | Description |
|------|-------------|
| 3.1 | Build Services Hero section |
| 3.2 | Build Services Grid (7 service cards, 3-col layout) |
| 3.3 | Build Detailed Service sections (alternating layouts for each service) |
| 3.4 | Build Trust Reinforcement section |
| 3.5 | Build Testimonial moment |
| 3.6 | Build Final CTA |
| 3.7 | Test responsive + animations |

### Phase 4: About Page
**Files:** `about.html`, `css/about.css`

| Task | Description |
|------|-------------|
| 4.1 | Build About Hero (gold animated underline) |
| 4.2 | Build Intro section (image + "Who We Are" text) |
| 4.3 | Build Story section (centered storytelling) |
| 4.4 | Build Founder section (portrait + details + signature quote) |
| 4.5 | Build Credentials section (navy bg, stat columns, gold icons) |
| 4.6 | Build Values section (2x2 grid) |
| 4.7 | Build Testimonial highlight |
| 4.8 | Build Final CTA |
| 4.9 | Test responsive + animations |

### Phase 5: Contact Page
**Files:** `contact.html`, `css/contact.css`, `js/contact-form.js`

| Task | Description |
|------|-------------|
| 5.1 | Build Contact Hero (immediate action trigger) |
| 5.2 | Build Contact Methods cards (Call / WhatsApp / Form) |
| 5.3 | Build Form section (name, phone, message + validation) |
| 5.4 | Integrate EmailJS for form submission |
| 5.5 | Build success/error message handling |
| 5.6 | Build Location + Map section |
| 5.7 | Build Urgency Strip |
| 5.8 | Test form flow end-to-end |

### Phase 6: FAQ Page
**Files:** `faq.html`, `css/faq.css`, `js/faq.js`

| Task | Description |
|------|-------------|
| 6.1 | Build FAQ Hero |
| 6.2 | Build Accordion component (expand/collapse, icon rotation) |
| 6.3 | Write all 7 FAQ answers |
| 6.4 | Build Quick Help Strip |
| 6.5 | Build Final CTA |
| 6.6 | Test accordion UX + mobile |

### Phase 7: Experience Page
**Files:** `experience.html`, `css/experience.css`, `js/counter.js`

| Task | Description |
|------|-------------|
| 7.1 | Build Experience Hero |
| 7.2 | Build Stats Snapshot with count-up animation |
| 7.3 | Build Case Category sections (4 alternating sections) |
| 7.4 | Build Approach section (4-step horizontal flow with connecting line) |
| 7.5 | Build Trust Reinforcement |
| 7.6 | Build Testimonial echo |
| 7.7 | Build Final CTA |
| 7.8 | Test count-up + responsive |

### Phase 8: Blog Pages
**Files:** `blog.html`, `blog-detail.html`, `css/blog.css`

| Task | Description |
|------|-------------|
| 8.1 | Build Blog Listing Hero |
| 8.2 | Build Blog Card grid (3-col, with hover title color shift) |
| 8.3 | Create 3–4 sample blog articles content |
| 8.4 | Build Blog Detail template (narrow reading width) |
| 8.5 | Build Inline CTA component |
| 8.6 | Build End-of-article CTA |
| 8.7 | Test reading UX + mobile |

### Phase 9: Polish & Optimization
| Task | Description |
|------|-------------|
| 9.1 | Cross-browser testing (Chrome, Firefox, Safari, Edge) |
| 9.2 | Mobile responsive testing (320px to 1440px+) |
| 9.3 | Performance audit (image optimization, minimal CSS/JS) |
| 9.4 | SEO meta tags, title tags, Open Graph tags for all pages |
| 9.5 | Accessibility check (keyboard nav, focus states, aria labels) |
| 9.6 | Final conversion flow testing (every CTA works correctly) |
| 9.7 | Add favicon and meta icons |

---

## 🔗 External Dependencies

| Dependency | Purpose | Integration |
|-----------|---------|-------------|
| **Google Fonts** | Playfair Display (headings) + Inter (body) | CSS `@import` in global.css |
| **EmailJS** | Contact form submission (no backend) | JS SDK via CDN |
| **Google Maps** | Location embed on Contact page | `<iframe>` embed |

---

## 📊 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `> 1024px` | Desktop: 2–3 column layouts |
| `768px – 1024px` | Tablet: 2 column layouts |
| `< 768px` | Mobile: Single column, sticky bottom bar |

---

## 🧠 Design Philosophy

> **"Serious. Trustworthy. Minimal. Powerful."**

- The website should feel like a **law firm office**, not a startup
- **Calm, confident, structured** — not flashy or over-designed
- The user should think: *"I can trust these people"* → *"I should call them"* → **They click CALL**
- Every page is a step in the conversion funnel:
  - **Home** → Entry point
  - **Services** → Clarity
  - **About** → Trust
  - **Contact** → Conversion
  - **FAQ** → Objection handling
  - **Experience** → Authority
  - **Blog** → Growth engine

---

> **⚠️ This plan requires your approval before development begins.** Please review all sections — pages, design system, file structure, and development phases — and confirm or request changes.
