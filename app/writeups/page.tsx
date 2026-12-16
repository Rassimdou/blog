import type { Metadata } from "next";
import { CategoryArchive } from "@/components/category-archive";
import { postCategories } from "@/lib/paths";

export const metadata: Metadata = { title: postCategories.ctf.label };

export default function WriteupsPage() {
  return <CategoryArchive category="ctf" description="Walkthroughs and takeaways from capture-the-flag challenges." />;
}
