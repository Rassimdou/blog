import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { postCategories } from "@/lib/paths";
import type { Post } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function PostHeader({ post }: { post: Post }) {
  const category = postCategories[post.category];

  return (
    <header className="post-heading">
      <Link className="back-link" href={category.path}>
        <ArrowLeft size={15} aria-hidden="true" />
        {category.label}
      </Link>
      <h1 className="page-title">{post.title}</h1>
      <div className="article-meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.difficulty && <span>{post.difficulty}</span>}
        {post.platform && <span>{post.platform}</span>}
      </div>
      {post.tags.length > 0 && (
        <ul className="article-tags" aria-label="Topics">
          {post.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      )}
    </header>
  );
}
