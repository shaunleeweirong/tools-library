---
name: Invoice Generator
shortDescription: Create professional invoices and track payments effortlessly
fullDescription: A sleek invoice generation tool for freelancers and small businesses. Create branded invoices, track payments, send reminders, and export financial reports. Supports multiple currencies and tax configurations.
category: Productivity
thumbnailImage: /images/tools/invoice-thumb.png
screenshots:
  - /images/tools/invoice-1.png
  - /images/tools/invoice-2.png
technicalRequirements: Node.js 18+, 1GB RAM
repositoryUrl: https://github.com/example/invoice-generator
price: 29
pricingType: one_time
externalUrl: https://invoice-generator.digitalee.io
lastUpdated: 2026-01-11
popular: true
---

# Invoice Generator - Installation Guide

## Overview

Create professional invoices, track payments, and manage your billing workflow with this self-hosted invoicing solution.

## Features

- Professional invoice templates
- Custom branding (logo, colors, fonts)
- Multi-currency support
- Automatic tax calculations
- Payment tracking and reminders
- PDF export and email sending
- Client management database
- Financial reporting

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/example/invoice-generator
cd invoice-generator
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Database

```bash
npm run db:setup
```

### 4. Configure Settings

Create a `.env` file:

```
DATABASE_URL=file:./invoices.db
SMTP_HOST=smtp.your-email.com
SMTP_USER=your_email
SMTP_PASS=your_password
```

### 5. Start the Application

```bash
npm run dev
```

## Usage

1. Add your business details in Settings
2. Add clients to your database
3. Create invoices with line items
4. Send directly or download as PDF

## Support

For additional help, contact support@digitalee.io
