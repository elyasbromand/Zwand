"use client";

import { useState, useRef } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { supabase, uploadImage } from "@/lib/supabase";
import Image from "next/image";
import BottomNav from "@/components/BottomNav";

export default function NewPostPage() {
  const { user } = useUser();
  const router = useRouter();
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function removeImage() {
    setImageFile(null);
    setImagePreview(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function handleSubmit() {
    if (!content.trim() && !imageFile) return;
    if (!user) return;
    setLoading(true);

    try {
      let imageUrl: string | null = null;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile, user.id);
      }

      const { error } = await supabase.from("posts").insert({
        user_id: user.id,
        content: content.trim(),
        image_url: imageUrl,
        user_name: user.fullName || user.username || "Anonymous",
        user_image: user.imageUrl || null,
      });

      if (error) throw error;
      router.push("/");
      router.refresh();
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  }

  const canPost = (content.trim().length > 0 || imageFile) && !loading;

  return (
    <div className="min-h-dvh flex flex-col max-w-lg mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 px-4 py-4 flex items-center justify-between border-b border-[#e8e2d9]" style={{ background: "var(--bg)" }}>
        <button
          onClick={() => router.back()}
          className="text-ink-400 text-sm font-light hover:text-ink-700 transition-colors"
        >
          Cancel
        </button>
        <span className="font-display text-lg text-ink-700">New entry</span>
        <button
          onClick={handleSubmit}
          disabled={!canPost}
          className="text-sm font-medium px-4 py-1.5 rounded-full transition-all disabled:opacity-30"
          style={{ background: canPost ? "var(--ink-primary)" : "#e8e2d9", color: canPost ? "#f9f6f1" : "#9e9690" }}
        >
          {loading ? "Posting…" : "Post"}
        </button>
      </div>

      <main className="flex-1 px-4 py-6 space-y-5">
        {/* User info */}
        <div className="flex items-center gap-3">
          {user?.imageUrl && (
            <Image
              src={user.imageUrl}
              alt="You"
              width={36}
              height={36}
              className="rounded-full object-cover"
              style={{ width: 36, height: 36 }}
            />
          )}
          <span className="text-ink-500 text-sm font-light">
            {user?.fullName || user?.username}
          </span>
        </div>

        {/* Text area */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind…"
          className="w-full bg-transparent text-ink-700 placeholder-ink-300 text-base font-light leading-relaxed resize-none focus:outline-none"
          style={{ minHeight: 160 }}
          autoFocus
          maxLength={2000}
        />

        {/* Image preview */}
        {imagePreview && (
          <div className="relative rounded-2xl overflow-hidden border border-[#e8e2d9]">
            <Image
              src={imagePreview}
              alt="Preview"
              width={600}
              height={400}
              className="w-full object-cover max-h-80"
              style={{ maxHeight: 320 }}
              unoptimized
            />
            <button
              onClick={removeImage}
              className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium"
              style={{ background: "rgba(0,0,0,0.55)", color: "#fff" }}
            >
              ✕
            </button>
          </div>
        )}
      </main>

      {/* Bottom toolbar */}
      <div className="border-t border-[#e8e2d9] px-4 py-3 flex items-center gap-4 safe-bottom" style={{ background: "var(--bg-card)" }}>
        <button
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-2 text-ink-400 text-sm hover:text-ink-700 transition-colors"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span className="font-light">Photo</span>
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleImageChange}
        />
        {content.length > 0 && (
          <span className="ml-auto text-xs text-ink-300">{content.length}/2000</span>
        )}
      </div>

      <BottomNav active="compose" />
    </div>
  );
}
