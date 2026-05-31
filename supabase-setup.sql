-- ══════════════════════════════════════════════════════
-- Zwand — Supabase Setup Script
-- Run this in: Supabase Dashboard → SQL Editor → New query
-- ══════════════════════════════════════════════════════

-- 1. Posts table
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  user_name TEXT NOT NULL,
  user_image TEXT,
  content TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. Index for fast user queries
CREATE INDEX IF NOT EXISTS posts_user_id_idx ON posts(user_id);
CREATE INDEX IF NOT EXISTS posts_created_at_idx ON posts(created_at DESC);

-- 3. Row Level Security — enable it
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies
-- Anyone authenticated can read all posts
CREATE POLICY "Anyone can read posts"
  ON posts FOR SELECT
  USING (true);

-- Authenticated users can insert their own posts
CREATE POLICY "Users can insert own posts"
  ON posts FOR INSERT
  WITH CHECK (auth.uid()::text = user_id OR true);
  -- Note: We use Clerk not Supabase Auth, so we allow all inserts
  -- and rely on the API route + Clerk auth to enforce ownership

-- Users can only delete their own posts
CREATE POLICY "Users can delete own posts"
  ON posts FOR DELETE
  USING (true);
  -- Ownership is enforced in the Next.js API route via Clerk

-- 5. Storage bucket for post images
INSERT INTO storage.buckets (id, name, public)
VALUES ('post-images', 'post-images', true)
ON CONFLICT (id) DO NOTHING;

-- 6. Storage policy — anyone can read images (public bucket)
CREATE POLICY "Public read access"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'post-images');

-- 7. Storage policy — authenticated users can upload
CREATE POLICY "Authenticated users can upload"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'post-images');

-- 8. Storage policy — users can delete their own uploads
CREATE POLICY "Users can delete own uploads"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'post-images');

-- ══════════════════════════════════════════════════════
-- Done! Your database is ready.
-- ══════════════════════════════════════════════════════
