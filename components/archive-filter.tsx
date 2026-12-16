"use client";

import { useState } from "react";
import { PostList } from "@/components/post-list";
import type { Post } from "@/lib/types";

const difficultyOrder = ["Easy", "Medium", "Hard"] as const;
type ArchivePost = Omit<Post, "content">;

export function ArchiveFilter({ posts }: { posts: ArchivePost[] }) {
  const [difficulty, setDifficulty] = useState<Post["difficulty"] | "All">("All");
  const levels = difficultyOrder.filter((level) => posts.some((post) => post.difficulty === level));
  const filteredPosts = difficulty === "All" ? posts : posts.filter((post) => post.difficulty === difficulty);

  return (
    <>
      <div className="archive-heading">
        <h2 className="section-label" id="posts">Posts</h2>
        {levels.length > 0 && (
          <div className="archive-filters" role="group" aria-label="Filter by difficulty">
            {(["All", ...levels] as const).map((level) => (
              <button
                key={level}
                type="button"
                aria-pressed={difficulty === level}
                onClick={() => setDifficulty(level)}
              >
                {level}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="sr-only" role="status">
        {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
      </p>
      <PostList posts={filteredPosts} />
    </>
  );
}
