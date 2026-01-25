# Architecture Documentation

## Overview

Digitalee - A portfolio/directory site showcasing professional-grade digital tools. Each tool links to its external website for purchase. This is a showcase site - no payments or user accounts are handled directly.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14+ (App Router) |
| UI Components | shadcn/ui + TailwindCSS |
| Hosting | Vercel |

**Disabled (kept for future use):**
- Database: Supabase (PostgreSQL)
- Authentication: Supabase Auth
- Email: Resend + React Email
- Payments: Stripe Checkout + Webhooks

## Directory Structure

```
/app                    # Next.js App Router
  /(dashboard)          # Dashboard route group (main UI)
    layout.tsx          # 2-column dashboard layout (sidebar + content)
    page.tsx            # Dashboard home page
    /tools/[id]         # Dynamic tool detail pages
  /api                  # API routes (disabled)
    /checkout           # [DISABLED] Stripe checkout
    /stripe/webhook     # [DISABLED] Stripe webhook
  /success              # Redirects to home (payments external)
  layout.tsx            # Root layout (fonts, providers)
  globals.css           # Global styles, CSS variables, animations

/components             # React components
  /layout               # Layout components
    app-sidebar.tsx     # Left navigation sidebar
    top-header.tsx      # Top bar with search, notifications
  /widgets              # Dashboard widgets
    best-sellers-widget.tsx
  /ui                   # shadcn/ui components
  hero-banner.tsx       # Hero with animated gradient
  tool-card-v2.tsx      # Enhanced tool cards with gradients
  tools-grid.tsx        # Tool cards grid with stagger animation
  tool-detail.tsx       # Tool detail content
  purchase-cta.tsx      # "Visit Tool" external link CTA

/lib                    # Utilities and clients
  types.ts              # TypeScript interfaces
  utils.ts              # Helper functions
  config.ts             # Site configuration loader
  tools.ts              # Tool content parser
  stripe.ts             # [DISABLED] Stripe client
  supabase.ts           # [DISABLED] Supabase client
  email.ts              # [DISABLED] Resend email client
  db.ts                 # [DISABLED] Database operations

/tools                  # Markdown tool content files
  *.md                  # Tool files with YAML frontmatter

/config                 # Configuration files
  site.json             # Site settings

/emails                 # [DISABLED] React Email templates
  tool-access.tsx       # Post-purchase email template

/public
  /images               # Static images
```

## Tool Frontmatter Schema

Each tool is defined as a Markdown file in `/tools` with this frontmatter:

```yaml
---
name: SEO Keyword Analyzer
shortDescription: Advanced keyword research tool
fullDescription: A powerful SEO tool...
category: SEO
thumbnailImage: /images/tools/seo-thumb.png
screenshots:
  - /images/tools/seo-1.png
technicalRequirements: Node.js 18+, 2GB RAM
repositoryUrl: https://github.com/example/seo-analyzer
price: 49                                    # Display only
pricingType: one_time                        # one_time | subscription
externalUrl: https://seo-analyzer.digitalee.io  # External purchase site
lastUpdated: 2026-01-10
popular: true
---

# Installation instructions in Markdown...
```

### Field Reference

| Field | Required | Description |
|-------|----------|-------------|
| `name` | Yes | Tool display name |
| `shortDescription` | Yes | Brief tagline (shown on cards) |
| `fullDescription` | No | Longer description (detail page) |
| `category` | Yes | Tool category for filtering |
| `thumbnailImage` | Yes | Card thumbnail path |
| `screenshots` | No | Gallery images array |
| `technicalRequirements` | No | System requirements |
| `repositoryUrl` | Yes | GitHub repo URL |
| `price` | Yes | Price in dollars (display only) |
| `pricingType` | Yes | `one_time` or `subscription` |
| `externalUrl` | Yes | External tool website for purchase |
| `lastUpdated` | No | Last update date |
| `popular` | No | Show in "Popular" section |

## Design System

### Typography
- **Display/Headings**: Outfit (Google Fonts)
- **Body**: DM Sans (Google Fonts)

### Color Palette
- **Primary**: Purple (`oklch(0.60 0.15 290)`)
- **Background**: Soft lavender white (`oklch(0.98 0.01 290)`)
- **Accent Gold**: For prices and CTAs (`oklch(0.82 0.14 85)`)
- **Accent Coral**: For alerts/live indicators (`oklch(0.70 0.18 25)`)

### Gradients
- **Hero**: Dark purple mesh for white text contrast
- **Card Gradients**: Vivid purple, pink, blue, teal (rotating)

### Animations
- `fade-in-up`: Card entrance animation
- `float`: Subtle floating effect for decorative elements
- `gradient-shift`: Hero background animation
- Stagger delays: `.stagger-1` through `.stagger-6`

## User Flow

1. User browses tools on homepage
2. User clicks tool → views detail page
3. User clicks "Visit Tool" → opens external website in new tab
4. User completes purchase on external tool website

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_APP_URL` | Yes | Your app URL |

**Optional (for future re-enabling of payments):**
| Variable | Required | Description |
|----------|----------|-------------|
| `STRIPE_SECRET_KEY` | No | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | No | Webhook signing secret |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Supabase service role key |
| `RESEND_API_KEY` | No | Resend API key for emails |

## Deployment

### Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add `NEXT_PUBLIC_APP_URL` environment variable
4. Deploy

No additional setup required since payments are handled externally.

## Re-enabling Payments (Future)

To re-enable the payment flow:

1. Uncomment code in:
   - `/lib/stripe.ts`
   - `/lib/email.ts`
   - `/app/api/checkout/route.ts`
   - `/app/api/stripe/webhook/route.ts`
   - `/app/success/page.tsx`

2. Update `/components/purchase-cta.tsx` to use checkout instead of external link

3. Configure environment variables:
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`

4. Set up Supabase database with transactions table

5. Configure Stripe webhook URL
