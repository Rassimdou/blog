"use client";

import { useEffect, useMemo, useState } from "react";
import type { ContentBlock } from "@/lib/types";
import { headingId } from "@/lib/utils";

export function TableOfContents({ content }: { content: ContentBlock[] }) {
  const [activeId, setActiveId] = useState("");
  const headings = useMemo(() => content.flatMap((block) => {
    if (block.type !== "heading" || block.level !== 2 || !block.text) return [];
    return [{ text: block.text, id: headingId(block.text) }];
  }), [content]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visibleHeading = entries.find((entry) => entry.isIntersecting);
      if (visibleHeading) setActiveId(visibleHeading.target.id);
    }, { rootMargin: "-90px 0px -75% 0px" });

    for (const heading of headings) {
      const target = document.getElementById(heading.id);
      if (target) observer.observe(target);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="Table of contents">
      <p className="section-label">On this page</p>
      <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
        {headings.map(({ text, id }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={activeId === id ? "location" : undefined}
              className="block leading-snug hover:text-primary aria-[current=location]:text-primary"
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
