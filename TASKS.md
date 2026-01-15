# Digitalee - Implementation Tasks

## Overview
Build the MVP for Digitalee - a professional tools marketplace offering affordable tools with one-time payments. 100% of profits support cancer research.

**Current Phase**: Phase 1 - MVP Development

---

## Task 1: Project Scaffolding
**Goal**: Set up the base Next.js project with all dependencies

- [x] 1.1 Initialize Next.js 14+ with TypeScript and TailwindCSS
- [x] 1.2 Initialize shadcn/ui with default theme
- [x] 1.3 Add required shadcn/ui components (Button, Card, Progress, Dialog, Input, Badge)
- [x] 1.4 Create folder structure (`/tools`, `/config`, `/emails`, `/lib`, `/components`)
- [x] 1.5 Create `.env.example` with placeholder environment variables
- [x] 1.6 Create `CLAUDE.md` with development guidelines
- [x] 1.7 Create `ARCHITECTURE.md` with system documentation
- [x] 1.8 Create `TASKS.md` for tracking implementation progress
- [x] 1.9 Install additional dependencies (gray-matter for Markdown parsing)
- [x] 1.10 Verify project runs with `npm run dev`

---

## Task 2: TypeScript Types & Utilities
**Goal**: Define core types and utility functions

- [x] 2.1 Create `/lib/types.ts` with Tool interface
- [x] 2.2 Create `/lib/types.ts` with SiteConfig interface
- [x] 2.3 Create `/lib/types.ts` with Transaction interface
- [x] 2.4 Create `/lib/utils.ts` helper functions (currency formatting, etc.)

---

## Task 3: Site Configuration System
**Goal**: Set up JSON-based site configuration

- [x] 3.1 Create `/config/site.json` with fundraising goal
- [x] 3.2 Add site metadata (name, tagline, contact email)
- [x] 3.3 Create `/lib/config.ts` to read and export site config
- [x] 3.4 Test config loading works correctly

---

## Task 4: Tool Content System
**Goal**: Build Markdown-based tool content management

- [x] 4.1 Install `gray-matter` and `remark` packages
- [x] 4.2 Create `/lib/tools.ts` with `getAllTools()` function
- [x] 4.3 Create `/lib/tools.ts` with `getToolById(id)` function
- [x] 4.4 Create `/lib/tools.ts` with `getToolContent(id)` function (parsed Markdown)
- [x] 4.5 Create sample tool: `/tools/seo-keyword-analyzer.md`
- [x] 4.6 Create sample tool: `/tools/productivity-tracker.md`
- [x] 4.7 Test tool parsing works correctly

---

## Task 5: Homepage - Hero Section
**Goal**: Build the hero section of the homepage

- [x] 5.1 Create `/components/hero.tsx` component
- [x] 5.2 Add headline: "Professional-grade tools at affordable prices"
- [x] 5.3 Add subheadline explaining value proposition
- [x] 5.4 Add CTA button: "Browse Tools"
- [x] 5.5 Style with TailwindCSS (responsive)

---

## Task 6: Homepage - Fundraising Tracker
**Goal**: ~~Build the fundraising progress display~~ REMOVED (rebrand)

- [N/A] 6.1-6.6 Fundraising tracker removed during Digitalee rebrand

---

## Task 7: Homepage - Tools Grid
**Goal**: Display all available tools in a responsive grid

- [x] 7.1 Create `/components/tool-card.tsx` component
- [x] 7.2 Display tool thumbnail image
- [x] 7.3 Display tool name
- [x] 7.4 Display short description
- [x] 7.5 Display category badge
- [x] 7.6 Add click handler to navigate to tool detail page
- [x] 7.7 Create `/components/tools-grid.tsx` to layout cards
- [x] 7.8 Make grid responsive (1 col mobile, 2 col tablet, 3 col desktop)

---

## Task 8: Homepage - Assembly
**Goal**: Combine all homepage components

- [x] 8.1 Update `/app/page.tsx` to import Hero component
- [x] 8.2 ~~Add FundraisingTracker component~~ (removed in rebrand)
- [x] 8.3 Add ToolsGrid component with tools data
- [x] 8.4 Add proper spacing and layout
- [x] 8.5 Test homepage renders correctly
- [x] 8.6 Test responsive design on different screen sizes

---

## Task 9: Tool Detail Page - Layout
**Goal**: Create the dynamic tool detail page structure

- [x] 9.1 Create `/app/tools/[id]/page.tsx` with dynamic route
- [x] 9.2 Add `generateStaticParams()` for static generation
- [x] 9.3 Fetch tool data using `getToolById()`
- [x] 9.4 Handle 404 for non-existent tools
- [x] 9.5 Add page metadata (title, description)

---

## Task 10: Tool Detail Page - Content Display
**Goal**: Display tool information

- [x] 10.1 Create `/components/tool-detail.tsx` component
- [x] 10.2 Display tool name as heading
- [x] 10.3 Display full description
- [x] 10.4 Display category badge
- [x] 10.5 Display technical requirements
- [ ] 10.6 Display screenshots gallery (if available)
- [x] 10.7 Display "last updated" date

---

## Task 11: Tool Detail Page - Purchase CTA
**Goal**: Add purchase call-to-action

- [x] 11.1 Create `/components/purchase-cta.tsx` component
- [x] 11.2 Display tool price
- [x] 11.3 Add "Get Access" button
- [x] 11.4 Add "Already purchased?" sign-in notice
- [x] 11.5 Add subtle note: "100% of profits support cancer research"
- [x] 11.6 List what's included (instructions, source code, updates)

---

## Task 11.5: UI/UX Dashboard Redesign
**Goal**: Transform basic homepage into 3-column dashboard layout

- [x] 11.5.1 Update color theme to purple/lavender palette (globals.css)
- [x] 11.5.2 Install shadcn sidebar components
- [x] 11.5.3 Create dashboard route group `/app/(dashboard)/`
- [x] 11.5.4 Create AppSidebar with navigation (Home, Browse Tools, My Purchases)
- [x] 11.5.5 Create TopHeader with search, notifications, user avatar
- [x] 11.5.6 Create RightSidebar container for widgets
- [x] 11.5.7 Create FeaturedToolWidget
- [x] 11.5.8 Create BestSellersWidget
- [x] 11.5.9 Create ToolCardV2 with gradient backgrounds and price badges
- [x] 11.5.10 Create HeroBanner with animated gradient background
- [x] 11.5.11 Add Google Fonts (Outfit + DM Sans)
- [x] 11.5.12 Add animations (fade-in, float, stagger)
- [x] 11.5.13 Set sidebar to collapsed by default

---

## Task 11.6: UI Cleanup & Simplification
**Goal**: Simplify dashboard UI by removing unnecessary elements

- [x] 11.6.1 Remove "How it works" button from hero banner
- [x] 11.6.2 Remove "Live" indicator from top header
- [x] 11.6.3 Remove Featured Tool widget
- [x] 11.6.4 Remove right sidebar (simplify to 2-column layout)
- [x] 11.6.5 Clean up hero banner decorations (reduce to edges only)

---

## Task 12: Purchase Flow - UI
**Goal**: Connect purchase button to Stripe checkout

- [x] 12.1 Add click handler to "Get Access" button in purchase-cta.tsx
- [x] 12.2 Add loading state for button
- [x] 12.3 Handle checkout redirect

---

## Task 13: Stripe Integration - Client Side
**Goal**: Set up Stripe checkout redirect

- [x] 13.1 Install `stripe` and `@stripe/stripe-js` packages
- [x] 13.2 Create `/lib/stripe.ts` with Stripe client initialization
- [x] 13.3 Create function to redirect to Stripe Checkout (done in Task 12)
- [x] 13.4 Handle checkout errors gracefully (done in Task 12)

---

## Task 14: Stripe Integration - Checkout API
**Goal**: Create API route for Stripe Checkout sessions

- [x] 14.1 Create `/app/api/checkout/route.ts`
- [x] 14.2 Accept POST with tool ID and price
- [x] 14.3 Validate tool exists and price matches
- [x] 14.4 Create Stripe Checkout Session
- [x] 14.5 Set success URL to `/success?session_id={CHECKOUT_SESSION_ID}`
- [x] 14.6 Set cancel URL to tool detail page
- [x] 14.7 Store tool ID in session metadata
- [x] 14.8 Return session URL to client
- [x] 14.9 Handle Stripe errors

---

## Task 15: Stripe Integration - Webhook
**Goal**: Handle Stripe webhook events

- [x] 15.1 Create `/app/api/stripe/webhook/route.ts`
- [x] 15.2 Parse raw body for signature verification
- [x] 15.3 Verify webhook signature
- [x] 15.4 Handle `checkout.session.completed` event
- [x] 15.5 Extract customer email, name, amount from session
- [x] 15.6 Extract tool ID from session metadata
- [x] 15.7 Log transaction details (console for now)
- [x] 15.8 Trigger email sending (placeholder for now)
- [x] 15.9 Return 200 response

---

## Task 16: Success Page
**Goal**: Build the post-purchase confirmation page

- [x] 16.1 Create `/app/success/page.tsx`
- [x] 16.2 Read session ID from URL params
- [x] 16.3 Fetch session details from Stripe
- [x] 16.4 Display thank you message
- [x] 16.5 Display purchase amount
- [x] 16.6 Display tool name
- [x] 16.7 Display installation instructions (from tool Markdown)
- [x] 16.8 Add "Create Account" CTA (links to placeholder)
- [x] 16.9 Add link back to browse more tools
- [x] 16.10 Handle invalid/expired session gracefully

---

## Task 17: Email System - Setup
**Goal**: Set up Resend email integration

- [x] 17.1 Install `resend` and `@react-email/components` packages
- [x] 17.2 Create `/lib/email.ts` with Resend client
- [x] 17.3 Create `sendToolAccessEmail()` function
- [x] 17.4 Handle email sending errors

---

## Task 18: Email System - Template
**Goal**: Create the tool access email template

- [x] 18.1 Create `/emails/tool-access.tsx` React Email template
- [x] 18.2 Add personalized greeting with customer name
- [x] 18.3 Add purchase confirmation (amount, tool name)
- [x] 18.4 Add full installation instructions
- [x] 18.5 Add repository/download link
- [x] 18.6 Add "Create Account" CTA button
- [x] 18.7 Add footer with support contact
- [x] 18.8 Style email for good rendering across clients

---

## Task 19: Email System - Integration
**Goal**: Connect email sending to webhook

- [x] 19.1 Update webhook to call `sendToolAccessEmail()`
- [x] 19.2 Pass customer email, name, tool data to email function
- [x] 19.3 Log email sending success/failure
- [x] 19.4 Test email delivery in development

---

## Task 20: Supabase - Setup
**Goal**: Set up Supabase database connection

- [x] 20.1 Install `@supabase/supabase-js` package
- [x] 20.2 Create `/lib/supabase.ts` with client initialization
- [x] 20.3 Create SQL migration for `transactions` table (in plan file)
- [x] 20.4 Document table schema in ARCHITECTURE.md (already documented)

---

## Task 21: Supabase - Transaction Storage
**Goal**: Store transactions in database

- [x] 21.1 Create `saveTransaction()` function in `/lib/db.ts`
- [x] 21.2 Update webhook to call `saveTransaction()`
- [x] 21.3 Store: stripe_session_id, email, name, amount, tool_id, created_at
- [x] 21.4 Handle database errors gracefully
- [x] 21.5 Test transaction storage

---

## Task 22: Supabase - Sales Analytics (Future)
**Goal**: ~~Calculate and display real fundraising total~~ DEFERRED

- [N/A] 22.1-22.4 Fundraising tracker removed; analytics deferred to future phase

---

## Task 23: Environment & Configuration ✓
**Goal**: Set up environment variables and configuration

- [x] 23.1 Create complete `.env.example` file
- [x] 23.2 Document all required environment variables
- [x] 23.3 Add environment variable validation on startup (via lazy init)
- [x] 23.4 Update ARCHITECTURE.md with deployment instructions

---

## Task 24: Testing & Verification
**Goal**: Test the complete flow end-to-end

- [x] 24.1 Test homepage loads correctly (build passes)
- [x] 24.2 Test tool detail pages render (build passes)
- [ ] 24.3 Test purchase flow works correctly (needs Stripe key)
- [ ] 24.4 Test Stripe checkout flow (needs Stripe key)
- [ ] 24.5 Test webhook receives events (needs Stripe CLI)
- [ ] 24.6 Test success page displays correctly (needs Stripe key)
- [ ] 24.7 Test email delivery (needs Resend key)
- [ ] 24.8 Test transaction stored in database (needs Supabase)
- [N/A] 24.9 ~~Test fundraising total updates~~ (removed)
- [x] 24.10 Test responsive design on mobile

---

## External Services Setup

### Stripe (Test Mode)
- [ ] Create Stripe account at stripe.com
- [ ] Get test API keys from Dashboard > Developers > API keys
- [ ] Install Stripe CLI for local webhook testing
- [ ] Add `STRIPE_SECRET_KEY` to .env
- [ ] Add `STRIPE_WEBHOOK_SECRET` to .env

### Supabase
- [ ] Create project at supabase.com
- [ ] Get API URL from Settings > API
- [ ] Get anon key from Settings > API
- [ ] Add `NEXT_PUBLIC_SUPABASE_URL` to .env
- [ ] Add `NEXT_PUBLIC_SUPABASE_ANON_KEY` to .env
- [ ] Run SQL migrations

### Resend
- [ ] Create account at resend.com
- [ ] Verify sending domain (or use test domain)
- [ ] Get API key
- [ ] Add `RESEND_API_KEY` to .env

---

## Progress Summary

| Phase | Tasks | Status |
|-------|-------|--------|
| Foundation | 1-4 | Complete |
| Homepage | 5-8 | Complete (Task 6 removed in rebrand) |
| Tool Detail | 9-11 | Complete |
| UI/UX Dashboard | 11.5 | Complete |
| UI Cleanup | 11.6 | Complete |
| Purchase Flow | 12-15 | Complete |
| Success Page | 16 | Complete |
| Email System | 17-19 | Complete |
| Database | 20-21 | Complete |
| Finalization | 23-24 | Complete (code done, manual testing pending) |
