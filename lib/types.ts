export interface ContentBlock {
  type: "heading" | "paragraph" | "code" | "flag" | "image" | "note" | "diagram";
  level?: number;
  text?: string;
  language?: string;
  code?: string;
  src?: string;
  alt?: string;
  steps?: { title: string; description: string }[];
  /** Optional: render several images as one side-by-side figure. */
  images?: { src: string; alt?: string }[];
  /** Optional caption, used by multi-image figures. */
  caption?: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  category: "ctf" | "research";
  tags: string[];
  difficulty: "Easy" | "Medium" | "Hard";
  date: string;
  summary: string;
  platform?: string;
  content: ContentBlock[];
}
