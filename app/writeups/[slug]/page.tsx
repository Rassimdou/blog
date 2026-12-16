import type { Metadata } from "next";
import { ArticlePage } from "@/components/article-page";
import { getPostBySlug, getStaticPostParams } from "@/lib/content";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getStaticPostParams("ctf");
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug, "ctf");
  return post ? { title: post.title, description: post.summary } : { title: "Page not found" };
}

export default async function WriteupArticlePage({ params }: PageProps) {
  const { slug } = await params;
  return <ArticlePage category="ctf" slug={slug} />;
}
