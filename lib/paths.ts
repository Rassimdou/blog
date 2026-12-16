import type { Post } from "./types";

export const postCategories = {
  ctf: { path: "/writeups", label: "CTF Writeups" },
  research: { path: "/articles", label: "Articles" },
} as const;

export function postPath(post: Pick<Post, "category" | "slug">) {
  return `${postCategories[post.category].path}/${post.slug}`;
}
