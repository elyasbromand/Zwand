import { currentUser } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import { Post } from "@/types";
import PostCard from "@/components/PostCard";
import BottomNav from "@/components/BottomNav";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";

async function getUserPosts(userId: string): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) return [];
  return data as Post[];
}

export default async function ProfilePage() {
  const user = await currentUser();
  if (!user) return null;

  const posts = await getUserPosts(user.id);

  return (
    <div className="min-h-dvh flex flex-col max-w-lg mx-auto">
      {/* Header */}
      <div className="px-4 pt-12 pb-6 border-b border-[#e8e2d9]">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h1 className="font-display text-2xl text-ink-800 mb-1">
              {user.fullName || user.username}
            </h1>
            <p className="text-ink-400 text-sm font-light">
              {posts.length} {posts.length === 1 ? "entry" : "entries"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {user.imageUrl && (
              <Image
                src={user.imageUrl}
                alt={user.fullName || "Profile"}
                width={48}
                height={48}
                className="rounded-full object-cover"
                style={{ width: 48, height: 48 }}
              />
            )}
            <UserButton
              appearance={{
                variables: { colorPrimary: "#1a1714" },
              }}
            />
          </div>
        </div>
      </div>

      <main className="flex-1 px-4 py-4 pb-28">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-display text-2xl text-ink-300 mb-3">Your canvas awaits</p>
            <p className="text-ink-400 text-sm font-light">Start writing your first entry.</p>
          </div>
        ) : (
          <div className="space-y-px">
            {posts.map((post, i) => (
              <PostCard key={post.id} post={post} currentUserId={user.id} index={i} showDelete />
            ))}
          </div>
        )}
      </main>

      <BottomNav active="profile" />
    </div>
  );
}
