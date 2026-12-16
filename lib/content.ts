import "server-only";
import fs from "fs";
import path from "path";
import type { Post } from "./types";

const postsDirectory = path.join(process.cwd(), "content/posts");

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".json"))
    .map((fileName) => {
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      return JSON.parse(fileContents) as Post;
    });

  // Sort posts by date in descending order
  return allPostsData.sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string, category: Post["category"]): Post | undefined {
  return getPostsByCategory(category).find((post) => post.slug === slug);
}

export function getPostsByCategory(category: Post["category"]): Post[] {
  return getAllPosts().filter((post) => post.category === category);
}

export function getStaticPostParams(category: Post["category"]) {
  const posts = getPostsByCategory(category);
  // Next's static export requires a parameter even when the archive is empty.
  return posts.length ? posts.map(({ slug }) => ({ slug })) : [{ slug: "coming-soon" }];
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((post) =>
    post.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
  );
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  getAllPosts().forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
}

