# Sacrament Meetings

A Week 02 WDD 430 assignment project built with Next.js App Router, TypeScript, and Tailwind CSS.

## Overview

Sacrament Meetings is a planner for ward and branch leaders to review sacrament meeting programs. It includes typed meeting data, reusable components, nested routes, API route handlers, a current Sunday redirect, and a printable meeting detail view.

## Routes

- `/` - Landing page
- `/meetings` - List of all meeting records
- `/meetings/current` - Redirects to the current Sunday meeting record
- `/meetings/[id]` - Detailed agenda view with print support
- `/api/meetings` - JSON API for all meetings
- `/api/meetings?date=2026-05-03` - JSON API filtered by date
- `/api/meetings/[id]` - JSON API for one meeting, with 400 and 404 handling

## Key Files

- `lib/types.ts` - TypeScript meeting interfaces
- `lib/meetings-db.ts` - Temporary in-memory meeting data and query helpers
- `components/Header.tsx` - Ward name and current date
- `components/NavLinks.tsx` - Active-link client navigation
- `components/MeetingCard.tsx` - Summary card for meeting list
- `components/MeetingDetail.tsx` - Full meeting agenda view
- `components/PrintButton.tsx` - Client print action

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run build
```

## Deployment

This project should be reviewed from the `peer-code-review` branch Pull Request and the Vercel preview deployment for that branch.
