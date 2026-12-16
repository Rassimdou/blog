import type { Metadata } from "next";
import { CategoryArchive } from "@/components/category-archive";
import { postCategories } from "@/lib/paths";

export const metadata: Metadata = { title: postCategories.research.label };

export default function ArticlesPage() {
  return <CategoryArchive category="research" description="Notes on security research, techniques, and findings." />;
}
