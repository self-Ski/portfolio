# Yahya Allaoui — Portfolio Website

## Current direction - December 1, 2026

Latest page-flow correction: no standalone stats section. Keep 10x ROAS and $150K/month as compact figures within the DA experience block. Mention 130K+ followers in the WhipSkiMaroc sentence alongside that experience. Page order is introduction, featured videos, logos, experience with contextual results, two further video rows, skills, and contact.

This update takes precedence over the original brief below.

- Position: Video Editor & Creative Producer. Lead with direct-response ads, VSLs, YouTube editing, and AI-assisted production.
- Recent experience: Dealership Accelerator, August 2026 onward, remote work for the US and Canadian markets. Work includes hook/body/CTA variations, VSLs, pre-proposal and thank-you videos, testimonials, captions, motion graphics, and separate audio deliveries.
- Include one-on-one coaching received from Kevin Anson through Dealership Accelerator. Do not imply an endorsement or a client relationship with Kevin.
- Keep existing verified organic audience metrics separate from paid-ad outcomes. No ROAS or conversion claims without supporting data.
- The site's downloadable English CV is public/CV_Yahya_Allaoui_EN.pdf. It uses the owner's December 1 uploaded CV, with the added DA results: ads he helped produce achieved 10x ROAS, and his ad creatives had US,000 in monthly ad spend. Currency is assumed USD pending any correction. Preserve this PDF and filename; do not rebuild it from the older draft.
- The owner's December 1 upload batch is integrated: nine unique Dealership Accelerator videos and five other brand videos. Duplicate identical links are included once. The DA cuts lead the top row, alongside NaviGuide, Hanoverian, Mayfair, Al Marssa, and Verena. Garmin starts the lower brand row, which also repeats three DA ads and Verena. All original work is retained. Do not invent case-study outcomes for individual videos.
- Voice: first person, concrete tasks and examples, short sentences. Avoid generic creative-industry claims.
- Current theme: dark throughout, requested by the owner. Charcoal page (#0e0e10), near-white foreground, muted gray copy, slightly lighter cards, and a dark logo strip (#151517). Keep buttons legible with dark text on light fills. The owner removed horizontal section divider lines.
- Layout: compact name, description, and buttons; immediately followed by one sliding row of ads. Brands and latest experience follow, then two more sliding rows for creator/AI work and motion/longer edits. Results, skills, and contact follow those rows.
- Work cards use native horizontal scrolling with opposite directions, pause controls, reduced-motion support, and click-to-open full videos. Existing public EditBay preview sources are reused for Garmin, Hanoverian, and NaviGuide; remaining pieces use existing posters until preview exports are available. All original 15 projects remain available. Edit project entries in src/data/work.ts.
- Autoplay update: all 13 sliding project cards use muted looping previews (six MP4 sources and seven YouTube autoplay embeds). Rows start sliding automatically and continue on hover. Only visible players load. The two Instagram-only reels remain as full-video links below the rows because their original MP4s could not be retrieved; do not claim these two autoplay. Glovo is saved in public/previews/glovo.mp4; Jumia and iPhone use the existing public EditBay MP4s. Pause motion also pauses previews. The default is autoplay, with manual pause still available.
- Latest upload and framing update supersedes the previous counts: 27 distinct autoplay projects across 31 placements, plus the two Instagram links. Preview iframes use each source's frame ratio to cover the card without player-side letterboxing; full players retain their original framing. The square DA ad is explicitly marked square. Al Marssa uses its existing EditBay MP4 for preview and full playback because its YouTube copy is marked blocked in Studio.

## Project Overview

Latest owner correction: remove "Untouched leads - alternate cut" (JdDSmOcwcsc) everywhere. Keep the original "Untouched leads". The active DA set now has eight videos; other project placements stay in the same order.

Personal portfolio website for **Yahya Allaoui**, a freelance video editor and AI developer based in Marrakech, Morocco. The site is the central hub recruiters and prospects land on after seeing his CV or cold pitch.

**Primary goal:** convert visitors into hire/contact actions.
**Secondary goal:** showcase work in a way that justifies premium remote rates ($3K-6K/month).

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Hosting:** Vercel
- **Domain:** yahyaallaoui.com (TBC at purchase)
- **No CMS** — all content hardcoded for speed; this is v1

## Design Direction

**Aesthetic:** Apple / SpaceX style — premium, cinematic, minimal.

### Visual Language
- **Background:** pure black (#000000) or very dark gray (#0A0A0A)
- **Text:** pure white (#FFFFFF) for primary, neutral gray (#A1A1AA) for secondary
- **Accent:** subtle, used sparingly. Optional warm gold (#D4A24C) for highlights, OR keep monochrome
- **Spacing:** generous whitespace, large vertical padding between sections (120px+ on desktop)
- **Borders:** none or very thin (1px white at 10% opacity)
- **Corners:** small radius (4-8px) or none — never overly rounded

### Typography
- **Headlines:** Inter or SF Pro Display, very bold weight (700-800), oversized
- **Body:** Inter Regular, comfortable reading size
- **Numbers (hero stats):** the largest type on the page — these are the primary visual element
- **Tracking:** tight on headlines, normal on body

### Motion & Interaction
- Smooth scroll behavior
- Subtle fade-in on scroll for sections (Framer Motion or CSS)
- Hover states on cards: scale 1.02, slight glow, no aggressive transforms
- Hero may have a looping background video at 30-50% opacity (cuts of his best work) — optional but adds Apple-tier polish
- No animated cursors, no parallax, no scroll-jacking

### Mobile-First
60%+ of visitors will be on mobile. Every section must work flawlessly on a 375px screen. Test before shipping.

## Page Structure

Single-page scroll site. 5 sections in this order:

### 1. Hero Section

**Above-the-fold first impression. 100vh height.**

- Optional looping background video (muted, autoplay, low opacity overlay)
- **Name:** "YAHYA ALLAOUI" — massive, bold
- **Tagline:** "Video Editor — Short-Form, Long-Form & AI Workflows"
- **Sub-tagline:** "Editing for global brands and creators from Marrakech, Morocco."
- **Three hero stats** (huge numbers, small labels):
  - **5M+** — peak reel views
  - **130K+** — followers built (own channel)
  - **500K+** — subscribers reached (SkillCapped)
- **Two CTAs:**
  - Primary: "Get in touch" (mailto link to yahyaallaoui5@gmail.com)
  - Secondary: "Download CV" (link to /CV_Yahya_Allaoui_EN.pdf in /public)
- Subtle scroll-down indicator at bottom

### 2. Brand Logo Wall — "Worked With"

**Trust-building section, placed high for fast credibility.**

- Section title: "Worked With" or "Featured Brands"
- Grayscale logos in equal-sized grid (5 logos, single row on desktop, 2x3 on mobile):
  - Garmin Qatar
  - Mayfair
  - KSTM Marketing Agency
  - SkillCapped
  - Carvertical
- Logos at ~60% opacity, hover to 100%
- No animation needed beyond hover

### 3. Featured Work

**The proof. Most important section.**

- Section title: "Selected Work"
- **Filter tabs at the top:**
  - All (default)
  - Brand Work
  - AI-Native
  - WhipSkiMaroc
  - Motion Graphics & 3D
- Grid of work cards (3 columns desktop, 1 column mobile)
- Each card shows:
  - Video embed or thumbnail with play overlay (use IG/YouTube native embeds where possible)
  - Title (e.g., "Garmin Qatar Campaign Reel")
  - Category tag (small text)
  - Context line (e.g., "Edited for Garmin Qatar's official Instagram. Selected for paid Meta ad rotation.")
  - View count if applicable (e.g., "5.1M views")
- 8-12 pieces total to start

### 4. Skills & Tools

**Compact, scannable, visual block.**

Three columns (one column on mobile):

**EDITING & POST**
- DaVinci Resolve Studio
- Fusion (2D / 3D Motion)
- Color Grading
- Sound Design

**AI VIDEO**
- Higgsfield
- Seedance 2.0
- Kling
- Veo

**AI IMAGE**
- GPT Image 2
- Nano Banana Pro
- Nano Banana 2

Below the columns, a one-liner:
**Languages:** Arabic (native) · English (fluent) · French (fluent) · Gulf Arabic (professional)

### 5. Contact

**Final conversion point.**

- Headline: "Let's work together" or "Open to remote work worldwide"
- Short paragraph: "Available for creators, agencies, and brands. Short-form, long-form, motion graphics, AI-augmented workflows. Based in Marrakech, working globally."
- **Contact methods (large, tap-friendly):**
  - Email: yahyaallaoui5@gmail.com (clickable mailto)
  - Phone: +212 665 18 44 81 (clickable tel:)
  - WhipSkiMaroc Instagram link
  - LinkedIn (when ready)
- Footer line: "© 2026 Yahya Allaoui — Marrakech, Morocco"

## Content Assets

All assets to be placed in `/public`:

- `/CV_Yahya_Allaoui_EN.pdf` — current English CV
- `/CV_Yahya_Allaoui_FR.pdf` — current French CV (optional secondary download)
- `/og-image.jpg` — Open Graph preview (1200x630, dark with name + tagline)
- `/favicon.ico` — minimal "YA" monogram or geometric mark
- `/logos/` — grayscale brand logos (SVG preferred)

## Performance Requirements

- **Lighthouse score 90+** on Mobile Performance
- **First Contentful Paint < 1.5s**
- **Total page weight < 2MB** (excluding embedded videos)
- All images optimized via Next.js Image component
- Lazy load videos below the fold
- No external scripts beyond analytics (optional)

## SEO & Meta

- **Title:** "Yahya Allaoui — Video Editor & AI Workflows"
- **Description:** "Freelance video editor based in Marrakech. Short-form, long-form, motion graphics, and AI-augmented workflows for creators and brands worldwide."
- **OG image:** dark background, name in white bold, tagline beneath
- **Twitter card:** summary_large_image
- **Sitemap:** auto-generated by Next.js
- **robots.txt:** allow all

## Tone & Copy Principles

- **Confident, not flashy.** Apple-level restraint.
- **Numbers over adjectives.** "5M+ views" beats "highly successful."
- **Short sentences.** Every word earns its place.
- **No "passionate," "creative storyteller," "video enthusiast."** All cliché.
- **No emojis.** Anywhere.
- **Active voice always.** "Edited Garmin Qatar campaigns" not "Was responsible for editing."

## Out of Scope (v1)

Skip these for now — add in v2 if needed:
- Blog
- Testimonials section (have 0-1 right now, looks weak)
- Service/pricing pages
- Contact form (mailto link is faster)
- Multi-language toggle
- Dark mode toggle (already dark by default)
- Newsletter signup
- Animated 3D scenes
- Custom cursors

## Build Order

1. Next.js project setup, Tailwind config, fonts loaded
2. Hero section (most important — gets it 80% right first)
3. Contact section (so the page has a top and a bottom)
4. Brand logo wall
5. Featured Work grid (with filter tabs)
6. Skills & Tools block
7. Polish: animations, hover states, mobile testing
8. SEO meta tags, OG image, favicon
9. Domain setup + Vercel deploy
10. Test on real phone before sharing the link

## Key Reminders for Claude

- **Mobile-first.** Always design and test on 375px width first, then scale up.
- **Performance is part of the brand.** A slow Apple-style site looks fake. Optimize aggressively.
- **No fake content.** Every brand name, view count, and credit must match what's documented in the CV.
- **No placeholder filler text.** If a section needs copy, write the real version.
- **Single source of truth for content:** the values in this MD file. If something contradicts, ask.

---

**Owner:** Yahya Allaoui
**Last updated:** April 30, 2026
**Status:** v1 in progress
