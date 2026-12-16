import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentRenderer } from "@/components/content-renderer";
import { PostHeader } from "@/components/post-header";
import { TableOfContents } from "@/components/table-of-contents";
import { getPostsByCategory } from "@/lib/content";
import { postPath } from "@/lib/paths";
import type { Post } from "@/lib/types";

export function ArticlePage({ slug, category }: { slug: string; category: Post["category"] }) {
  const posts = getPostsByCategory(category);
  const index = posts.findIndex((post) => post.slug === slug);
  const post = posts[index];

  if (!post) notFound();

  const olderPost = posts[index + 1];
  const newerPost = posts[index - 1];

  return (
    <article className="article-layout">
      <div className="article-body">
        <PostHeader post={post} />
        <ContentRenderer content={post.content} />
        {(olderPost || newerPost) && (
          <nav className="article-pagination" aria-label="Related articles">
            {olderPost && (
              <Link href={postPath(olderPost)}>
                <span>Older article</span>
                {olderPost.title}
              </Link>
            )}
            {newerPost && (
              <Link href={postPath(newerPost)}>
                <span>Newer article</span>
                {newerPost.title}
              </Link>
            )}
          </nav>
        )}
      </div>

      <aside className="article-aside" aria-label="In this article">
        <TableOfContents content={post.content} />
      </aside>
    </article>
  );
}
