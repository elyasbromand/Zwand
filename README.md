# Zwand 📖

A minimal, beautiful personal journal app. Write entries, attach photos, share with friends.

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Clerk · Supabase · PWA

---

## 🚀 Setup in 4 Steps

### Step 1 — Install dependencies

```bash
npm install
```

### Step 2 — Add your environment variables

Fill in `.env.local` with your keys:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

### Step 3 — Set up Supabase database

1. Go to your Supabase project → **SQL Editor** → **New query**
2. Paste the entire contents of `supabase-setup.sql`
3. Click **Run**

### Step 4 — Run locally

```bash
npm run dev
```

Visit http://localhost:3000

---

## 📱 Install as PWA on iPhone

1. Deploy to Vercel (see below)
2. Open the deployed URL in Safari
3. Tap **Share** → **Add to Home Screen**
4. Done — it's an app now!

---

## ☁️ Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts, then add env vars in Vercel dashboard
# Project Settings → Environment Variables
```

Or push to GitHub and import at vercel.com/new — it auto-detects Next.js.

**Important:** After deploying, add your production URL to Clerk:

- Clerk Dashboard → Your App → Domains → Add your `.vercel.app` domain

---

## 🎨 PWA Icons

Replace these placeholder files in `/public/` with real icons:

- `icon-192.png` (192×192px)
- `icon-512.png` (512×512px)
- `apple-touch-icon.png` (180×180px)

Use https://realfavicongenerator.net to generate them easily.
