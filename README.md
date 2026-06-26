# Aura Studio — Coming Soon

A standalone, single-page "coming soon" site: a full-screen looping
video background with the Aura Studio logo, a headline, and an email
signup overlaid on top. Deploys with **zero required configuration** —
no database, no email setup needed to go live.

This is intentionally separate from the main Aura Studio project so it
can be deployed and live on its own domain (or a temporary one) while
the full site is still being built.

## Adding your video

See [`public/video/README.md`](public/video/README.md) for exact file
names and export settings. Short version: export your After Effects
animation as `coming-soon.mp4`, drop it in `public/video/`, redeploy.
The page works fine with no video file too — it falls back to a solid
black background automatically.

## Local setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## The email signup

When someone submits their email:

1. If `MONGODB_URI` is set, the email is saved to a `signups` collection.
2. If Zoho SMTP variables are set, you get a notification email.
3. Either way, the visitor sees a success message.

**Both are optional.** If neither is configured, signups are simply
logged to the server's console (visible in Vercel's function logs) —
the page still works correctly and the visitor still sees the success
message. This means you can deploy today and wire up real persistence
whenever you're ready, with no code changes needed later (just add the
environment variables in Vercel and redeploy).

Copy `.env.example` to `.env.local` if you want to enable either:

```bash
cp .env.example .env.local
```

## Deployment (GitHub + Vercel)

```bash
git init -b main
git add -A
git commit -m "Coming soon page"
git remote add origin <your-repo-url>
git push -u origin main
```

Then import the repo at [vercel.com/new](https://vercel.com/new) — no
environment variables required for a basic deploy. Add them later in
Vercel's Project Settings whenever you want email notifications or
database persistence, then redeploy.

## What's deliberately NOT here

No admin dashboard, no CMS, no MongoDB requirement, no SEO indexing
(robots.txt blocks all crawling, and the page metadata sets
`noindex`/`nofollow`) — this is a placeholder, not a page you want
Google ranking. When the real site is ready, just point your domain at
that deployment instead and this one can be taken down.
