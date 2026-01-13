# Architecture Documentation

## Overview

Digitalee - A professional tools marketplace offering affordable, professional-grade tools with one-time payments. 100% of profits support cancer research.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14+ (App Router) |
| UI Components | shadcn/ui + TailwindCSS |
| Database | Supabase (PostgreSQL) |
| Authentication | Supabase Auth |
| Email | Resend + React Email |
| Payments | Stripe Checkout + Webhooks |
| Hosting | Vercel |

## Directory Structure

```
/app                    # Next.js App Router
  /(dashboard)          # Dashboard route group (main UI)
    layout.tsx          # 2-column dashboard layout (sidebar + content)
    page.tsx            # Dashboard home page
    /tools/[id]         # Dynamic tool detail pages
  /api                  # API routes
    /checkout           # Stripe checkout session creation
    /stripe/webhook     # Stripe webhook handler
  /success              # Post-purchase success page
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
  purchase-cta.tsx      # Purchase call-to-action

/lib                    # Utilities and clients
  types.ts              # TypeScript interfaces
  utils.ts              # Helper functions
  config.ts             # Site configuration loader
  tools.ts              # Tool content parser
  stripe.ts             # Stripe client
  supabase.ts           # Supabase client
  email.ts              # Resend email client
  db.ts                 # Database operations

/tools                  # Markdown tool content files
  *.md                  # Tool files with YAML frontmatter

/config                 # Configuration files
  site.json             # Site settings

/emails                 # React Email templates
  tool-access.tsx       # Post-purchase email template

/public
  /images               # Static images
```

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

## Data Flow

### Purchase Flow
1. User browses tools on homepage
2. User clicks tool → views detail page
3. User clicks "Get Access" → proceeds to checkout
4. User completes payment → redirected to Stripe Checkout
5. Stripe processes payment
6. Webhook receives `checkout.session.completed`
7. System stores transaction in Supabase
8. System sends email via Resend with installation instructions
9. User redirected to success page

### Content Management
- Tools defined as Markdown files in `/tools` directory
- YAML frontmatter contains metadata (name, description, category, etc.)
- Markdown body contains installation instructions
- No code changes needed to add new tools

## Database Schema

### transactions
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| stripe_session_id | text | Stripe checkout session ID |
| email | text | Customer email |
| name | text | Customer name |
| amount | integer | Purchase amount in cents |
| tool_id | text | Tool identifier |
| created_at | timestamp | Transaction timestamp |

### users (Phase 3)
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key (Supabase Auth) |
| email | text | User email |
| created_at | timestamp | Account creation |

### tool_access (Phase 3)
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | Foreign key to users |
| tool_id | text | Tool identifier |
| access_date | timestamp | When access was granted |

## API Endpoints

### POST /api/checkout
Creates Stripe Checkout session for donation.

**Request:**
```json
{
  "toolId": "seo-keyword-analyzer",
  "amount": 5000
}
```

**Response:**
```json
{
  "url": "https://checkout.stripe.com/..."
}
```

### POST /api/stripe/webhook
Handles Stripe webhook events. Processes `checkout.session.completed` to:
- Store transaction in database
- Send confirmation email

## Environment Variables

See `.env.example` for required variables.

## Deployment

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Configure Stripe webhook URL: `https://yourdomain.com/api/stripe/webhook`
5. Deploy
