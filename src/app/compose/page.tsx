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
  const [showSheet, setShowSheet] = useState(false);

  const cameraRef = useRef<HTMLInputElement>(null);
  const libraryRef = useRef<HTMLInputElement>(null);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    if (cameraRef.current) cameraRef.current.value = "";
    if (libraryRef.current) libraryRef.current.value = "";
  }

  function removeImage() {
    setImageFile(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
  }

  function openCamera() {
    setShowSheet(false);
    setTimeout(() => cameraRef.current?.click(), 80);
  }

  function openLibrary() {
    setShowSheet(false);
    setTimeout(() => libraryRef.current?.click(), 80);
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
    <>
      <div className="min-h-dvh flex flex-col max-w-lg mx-auto">

        {/* ── Top bar ── */}
        <div
          className="sticky top-0 z-10 px-4 py-4 flex items-center justify-between border-b border-[#e8e2d9]"
          style={{ background: "var(--bg)" }}
        >
          <button
            onClick={() => router.back()}
            className="text-ink-400 text-sm font-light"
          >
            Cancel
          </button>
          <span className="font-display text-lg text-ink-700">New entry</span>
          <button
            onClick={handleSubmit}
            disabled={!canPost}
            className="text-sm font-medium px-4 py-1.5 rounded-full transition-all disabled:opacity-30"
            style={{
              background: canPost ? "#1a1714" : "#e8e2d9",
              color: canPost ? "#f9f6f1" : "#9e9690",
            }}
          >
            {loading ? "Posting…" : "Post"}
          </button>
        </div>

        {/* ── Main content ── */}
        <main className="flex-1 px-4 pt-5 pb-32 flex flex-col gap-5">

          {/* Author row */}
          <div className="flex items-center gap-3">
            {user?.imageUrl ? (
              <Image
                src={user.imageUrl}
                alt="You"
                width={36}
                height={36}
                className="rounded-full object-cover flex-shrink-0"
                style={{ width: 36, height: 36 }}
              />
            ) : (
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0"
                style={{ background: "#ebe0cc", color: "#6b6560" }}
              >
                {(user?.fullName || user?.username || "?")[0].toUpperCase()}
              </div>
            )}
            <span className="text-ink-500 text-sm font-light">
              {user?.fullName || user?.username}
            </span>
          </div>

          {/* Textarea */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind…"
            className="w-full bg-transparent text-ink-700 placeholder-ink-300 text-base font-light leading-relaxed resize-none focus:outline-none"
            style={{ minHeight: 140 }}
            maxLength={2000}
          />

          {/* ── Photo attach button — always visible ── */}
          {!imagePreview && (
            <button
              onClick={() => setShowSheet(true)}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-dashed border-[#d4ccbf] text-ink-400 active:bg-cream-100 transition-colors w-full"
              style={{ background: "rgba(244,237,224,0.4)" }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="3"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/>
                <path d="M21 15l-5-5L5 21" strokeLinejoin="round"/>
              </svg>
              <span className="text-sm font-light">Attach a photo</span>
              <svg className="ml-auto" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}

          {/* Image preview */}
          {imagePreview && (
            <div className="relative rounded-2xl overflow-hidden border border-[#e8e2d9]">
              <Image
                src={imagePreview}
                alt="Preview"
                width={600}
                height={400}
                className="w-full object-cover"
                style={{ maxHeight: 300 }}
                unoptimized
              />
              {/* Change / remove row */}
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-3 py-2"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)" }}>
                <button
                  onClick={() => setShowSheet(true)}
                  className="text-white text-xs font-medium px-3 py-1 rounded-full"
                  style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}
                >
                  Change
                </button>
                <button
                  onClick={removeImage}
                  className="text-white text-xs font-medium px-3 py-1 rounded-full"
                  style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}
                >
                  Remove
                </button>
              </div>
            </div>
          )}

          {content.length > 100 && (
            <p className="text-right text-xs text-ink-300">{content.length} / 2000</p>
          )}
        </main>

        <BottomNav active="compose" />
      </div>

      {/* Hidden inputs */}
      <input ref={libraryRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleImageChange} />

      {/* Action sheet */}
      {showSheet && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setShowSheet(false)} />
          <div
            className="fixed bottom-0 left-0 right-0 z-50 px-4 animate-fade-up"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 8px) + 12px)" }}
          >
            <div
              className="rounded-2xl overflow-hidden mb-3"
              style={{ background: "#fdfcf8", border: "1px solid #e8e2d9" }}
            >
              <button
                onClick={openCamera}
                className="w-full px-5 py-4 text-left text-ink-700 text-[15px] font-light flex items-center gap-3 border-b border-[#e8e2d9] active:bg-[#f4ede0]"
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
                Take Photo
              </button>
              <button
                onClick={openLibrary}
                className="w-full px-5 py-4 text-left text-ink-700 text-[15px] font-light flex items-center gap-3 active:bg-[#f4ede0]"
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="3"/>
                  <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/>
                  <path d="M21 15l-5-5L5 21" strokeLinejoin="round"/>
                </svg>
                Choose from Library
              </button>
            </div>
            <button
              onClick={() => setShowSheet(false)}
              className="w-full py-4 rounded-2xl text-ink-700 text-[15px] font-medium active:opacity-70"
              style={{ background: "#fdfcf8", border: "1px solid #e8e2d9" }}
            >
              Cancel
            </button>
          </div>
        </>
      )}
    </>
  );
}
