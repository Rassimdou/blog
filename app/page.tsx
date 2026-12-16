import Link from "next/link";
import { PostList } from "@/components/post-list";
import { getAllPosts } from "@/lib/content";

export default function HomePage() {
  return (
    <div className="reading-width">
      <header className="page-intro">
        <h1 className="page-title home-title">
          Articles<br className="hidden sm:block" />{" "}
          <span className="text-primary">&amp;</span> CTF writeups
        </h1>
        <p>Notes and writeups by <Link className="text-link" href="/about">Rassim Douaouria</Link>.</p>
      </header>

      <section className="archive-section" aria-labelledby="posts">
        <h2 className="section-label" id="posts">Posts</h2>
        <PostList posts={getAllPosts()} showCategory />
      </section>
    </div>
  );
}
