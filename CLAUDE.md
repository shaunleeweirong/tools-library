# Development Guidelines

This file contains the rules and guidelines for AI-assisted development on this project.

## Core Principles

### 1. Think First, Read Code
- First think through the problem and read the codebase for relevant files
- Never speculate about code you have not opened
- If a specific file is referenced, MUST read it before answering
- Investigate and read relevant files BEFORE answering questions about the codebase
- Never make claims about code before investigating unless certain of the answer
- Give grounded and hallucination-free answers

### 2. Check In Before Major Changes
- Before making any major changes, check in with the user to verify the plan
- Get approval before significant refactors or architectural changes

### 3. Communicate Changes Clearly
- Every step of the way, provide a high-level explanation of what changes were made
- Keep explanations concise but informative

### 4. Simplicity Above All
- Make every task and code change as simple as possible
- Avoid massive or complex changes
- Every change should impact as little code as possible
- Everything is about simplicity

### 5. Maintain Documentation
- Keep `ARCHITECTURE.md` up to date with how the app works inside and out
- Document significant architectural decisions

### 6. UI/UX Standards
- Use shadcn/ui for all UI components
- Refer to shadcn MCP for component usage
- Follow shadcn design patterns and conventions

### 7. Use Latest Documentation
- Refer to relevant MCPs to get the latest documentation
- Stay current with library and framework updates

### 8. Error Handling
- Include error logging with clear context
- Errors should indicate:
  - Where the error occurred
  - What the error is about
  - Helpful debugging information

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **UI Components**: shadcn/ui + TailwindCSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Email**: Resend (React Email templates)
- **Payments**: Stripe Checkout + Webhooks
- **Hosting**: Vercel

## File Structure

```
/app                    # Next.js App Router pages
  /(dashboard)          # Dashboard route group (main UI)
    layout.tsx          # 3-column dashboard layout
    page.tsx            # Dashboard home
    /tools/[id]         # Tool detail pages
/components             # Reusable UI components
  /layout               # Layout components (sidebar, header)
  /widgets              # Dashboard widgets
  /ui                   # shadcn/ui components
/lib                    # Utility functions, API clients
/tools                  # Markdown tool files (content)
/config                 # Site configuration JSON
/public/images          # Static images
/emails                 # React Email templates
```

## Task Management (IMPORTANT)

- **ALWAYS refer to `TASKS.md`** to know what needs to be done next
- Follow the task order strictly - complete tasks in sequence
- **Check off each task immediately** once it is completed by changing `[ ]` to `[x]`
- Do not skip ahead or work on tasks out of order without user approval
- If a task is blocked, note it and ask the user how to proceed

## Related Documentation

- `TASKS.md` - Implementation progress tracking (source of truth for what to do next)
- `ARCHITECTURE.md` - System architecture documentation
