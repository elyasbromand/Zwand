"use client";

import Image from "next/image";
import { Post } from "@/types";
import { useState } from "react";
import { useRouter } from "next/navigation";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d`;
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

interface PostCardProps {
  post: Post;
  currentUserId: string;
  index?: number;
  showDelete?: boolean;
}

export default function PostCard({ post, currentUserId, index = 0, showDelete = false }: PostCardProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const isOwn = post.user_id === currentUserId;

  async function handleDelete() {
    if (!confirm("Delete this entry?")) return;
    setDeleting(true);
    await fetch("/api/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId: post.id }),
    });
    router.refresh();
  }

  return (
    <>
      <article
        className="py-5 border-b border-[#e8e2d9] animate-fade-up"
        style={{ animationDelay: `${index * 40}ms`, opacity: deleting ? 0.4 : 1, transition: "opacity 0.2s" }}
      >
        {/* Author row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            {post.user_image ? (
              <Image
                src={post.user_image}
                alt={post.user_name}
                width={28}
                height={28}
                className="rounded-full object-cover flex-shrink-0"
                style={{ width: 28, height: 28 }}
              />
            ) : (
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0"
                style={{ background: "var(--cream)", color: "var(--ink-secondary)" }}>
                {post.user_name[0]?.toUpperCase()}
              </div>
            )}
            <span className="text-sm text-ink-500 font-light">{post.user_name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-ink-300">{timeAgo(post.created_at)}</span>
            {(showDelete || isOwn) && (
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="text-ink-300 hover:text-ink-600 transition-colors text-xs"
                title="Delete"
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        {post.content && (
          <p className="text-ink-700 text-[15px] font-light leading-relaxed mb-4 whitespace-pre-wrap">
            {post.content}
          </p>
        )}

        {/* Image */}
        {post.image_url && (
          <button
            onClick={() => setImageOpen(true)}
            className="w-full rounded-xl overflow-hidden block"
            style={{ background: "var(--cream)" }}
          >
            <Image
              src={post.image_url}
              alt="Post image"
              width={600}
              height={400}
              className="w-full object-cover max-h-72 hover:opacity-95 transition-opacity"
              style={{ maxHeight: 288 }}
            />
          </button>
        )}
      </article>

      {/* Lightbox */}
      {imageOpen && post.image_url && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setImageOpen(false)}
        >
          <Image
            src={post.image_url}
            alt="Post image"
            width={1200}
            height={900}
            className="max-w-full max-h-[90dvh] object-contain rounded-lg"
            unoptimized
          />
        </div>
      )}
    </>
  );
}
