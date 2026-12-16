import Link from "next/link";
import { postCategories, postPath } from "@/lib/paths";
import type { Post } from "@/lib/types";
import { formatDate } from "@/lib/utils";

type ListedPost = Pick<Post, "id" | "title" | "slug" | "date" | "category" | "summary">;

interface PostListProps {
  posts: ListedPost[];
  showCategory?: boolean;
  emptyMessage?: string;
}

export function PostList({ posts, showCategory, emptyMessage = "No posts yet." }: PostListProps) {
  if (!posts.length) {
    return <p className="empty-list">{emptyMessage}</p>;
  }

  return (
    <ul className="post-list">
      {posts.map((post) => {
        const category = postCategories[post.category];

        return (
          <li key={post.id} className="post-row">
            <div className="post-meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {showCategory && <Link href={category.path}>{category.label}</Link>}
            </div>
            <div className="post-preview">
              <h3><Link href={postPath(post)}>{post.title}</Link></h3>
              <p>{post.summary}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
