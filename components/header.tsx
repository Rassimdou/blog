"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { postCategories } from "@/lib/paths";

const navigation = [
  { path: "/", label: "All" },
  postCategories.ctf,
  postCategories.research,
  { path: "/about", label: "About" },
];

export function Header() {
  const path = (usePathname() ?? "/").replace(/\/$/, "") || "/";

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-width header-inner">
        <Link href="/" className="wordmark" aria-label="rzyux home">
          rzyux<span aria-hidden="true">.</span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map(({ path: href, label }) => {
            const isPage = path === href;
            const isSection = href !== "/" && path.startsWith(`${href}/`);

            return (
              <Link
                key={href}
                href={href}
                aria-current={isPage ? "page" : isSection ? "location" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
