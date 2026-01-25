---
name: Database Backup Tool
shortDescription: Automated backups for PostgreSQL, MySQL, and MongoDB
fullDescription: Schedule automatic database backups with encryption, compression, and cloud storage integration. Supports PostgreSQL, MySQL, MongoDB, and SQLite with point-in-time recovery.
category: Development
thumbnailImage: /images/tools/backup-thumb.png
screenshots:
  - /images/tools/backup-1.png
  - /images/tools/backup-2.png
technicalRequirements: Node.js 18+, 1GB RAM
repositoryUrl: https://github.com/example/database-backup-tool
price: 34
pricingType: one_time
externalUrl: https://db-backup.digitalee.io
lastUpdated: 2026-01-08
popular: false
---

# Database Backup Tool - Installation Guide

## Overview

Automate your database backups with scheduled jobs, encryption, and cloud storage integration.

## Features

- Support for PostgreSQL, MySQL, MongoDB, SQLite
- Scheduled automatic backups
- AES-256 encryption
- Compression (gzip, zstd)
- Upload to S3, GCS, Azure, or local storage
- Retention policies
- Email notifications
- One-click restore
- Backup verification

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/example/database-backup-tool
cd database-backup-tool
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Databases

Create a `config.yaml`:

```yaml
databases:
  - name: production_db
    type: postgresql
    host: localhost
    port: 5432
    user: admin
    password: secret
    database: myapp

storage:
  type: s3
  bucket: my-backups
  region: us-east-1
```

### 4. Set Up Encryption Key

```bash
npm run generate-key
```

### 5. Start the Application

```bash
npm run dev
```

## Scheduling

Backups run via cron syntax:
- `0 2 * * *` - Daily at 2 AM
- `0 */6 * * *` - Every 6 hours

## Support

For additional help, contact support@digitalee.io
