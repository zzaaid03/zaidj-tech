---
specimenId: "SPEC-001"
title: "Life OS"
tagline: "Reads your inbox and keeps your job applications up to date."
year: 2026
stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Supabase Storage", "OpenAI / GPT-6 Luna", "Gmail API"]
status: "shipped"
demoType: "playable"
repoUrl: "https://github.com/zzaaid03/life-os"
liveUrl: "https://lifeos.deadthrone.dev"
role: "Sole developer: product, architecture, Flutter client, Postgres schema and security model, and the AI layer."
order: 1
---

## Why I built it

My job search was scattered across four places: applications in email, deadlines in a calendar,
to-dos in a task app, everything else in notes. Keeping them in sync was a chore of its own. Life OS
is one place that does the syncing for me, and I use it every day.

## What it does

- **Reads your inbox.** It finds job updates, bills, appointments, deliveries and subscriptions, and
  updates an existing application instead of creating a duplicate.
- **Breaks goals into tasks.** Type a goal in plain language and get small steps you can start today.
- **Finds your documents.** Describe a file in your own words, and it turns up even if you forgot its
  name.
- **Cooks with you.** Ask for a dish, send the ingredients to a grocery list, then follow it step by
  step with timers.

## Where I left the AI out

The daily brief has no model in it. Every sentence is built in code from your own data, because a
model could get numbers wrong that I already have. Recipe servings are rescaled in code too, so
changing them is instant and can't change the dish.

## The hard parts

**Permissions.** My row-level security policies were correct, and every query still failed. Postgres
also needs table-level grants, which Supabase doesn't add for tables created in raw SQL. I fixed it
for every table and role in one pass.

**Trusting model output.** Scan results go straight into someone's job tracker, so every response is
validated on the server first. If it isn't valid, the scan fails visibly instead of saving bad data.

**Reminders against cook timers.** Changing a task used to clear every notification on the phone,
which would have cancelled a running cook timer. Each kind of notification now has its own range of
ids.

## Privacy

To avoid suggesting the same task twice, the app stores only the Gmail message id, never the email
itself. File contents never go to the model, only the file name and the line you wrote about it.

## Where it stands

It's live on the web, with an Android APK built and an iOS build on my own phone. If I started again,
I'd build the same engine for general use, with job hunting as just one thing you can point it at.
