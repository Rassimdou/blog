import { ArchiveFilter } from "@/components/archive-filter";
import { getPostsByCategory } from "@/lib/content";
import { postCategories } from "@/lib/paths";
import type { Post } from "@/lib/types";

interface CategoryArchiveProps {
  category: Post["category"];
  description: string;
}

export function CategoryArchive({ category, description }: CategoryArchiveProps) {
  const posts = getPostsByCategory(category).map(({ content, ...post }) => post);

  return (
    <div className="reading-width">
      <header className="page-intro">
        <h1 className="page-title">{postCategories[category].label}</h1>
        <p>{description}</p>
      </header>

      <section className="archive-section" aria-labelledby="posts">
        <ArchiveFilter posts={posts} />
      </section>
    </div>
  );
}
