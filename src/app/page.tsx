import { currentUser } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import { Post } from "@/types";
import PostCard from "@/components/PostCard";
import BottomNav from "@/components/BottomNav";
import Header from "@/components/Header";

async function getPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error(error);
    return [];
  }
  return data as Post[];
}

export default async function HomePage() {
  const user = await currentUser();
  const posts = await getPosts();

  return (
    <div className="min-h-dvh flex flex-col max-w-lg mx-auto">
      <Header user={user} />

      <main className="flex-1 px-4 py-2 pb-28">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-display text-2xl text-ink-300 mb-3">Nothing yet</p>
            <p className="text-ink-400 text-sm font-light">Be the first to write something.</p>
          </div>
        ) : (
          <div className="space-y-px">
            {posts.map((post, i) => (
              <PostCard key={post.id} post={post} currentUserId={user?.id ?? ""} index={i} />
            ))}
          </div>
        )}
      </main>

      <BottomNav active="home" />
    </div>
  );
}
