"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteNav() {
  const pathname = usePathname();
  const onPostsPage = pathname.startsWith("/posts");
  const onAboutPage = pathname === "/about";

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-brand" href="/posts" aria-label="Dev Blog home">
          <span>dev<span className="site-brand__accent">blog</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link
            className={onPostsPage ? "site-nav__link is-active" : "site-nav__link"}
            href="/posts"
            aria-current={onPostsPage ? "page" : undefined}
          >
            Posts
          </Link>
          <Link
            className={onAboutPage ? "site-nav__link is-active" : "site-nav__link"}
            href="/about"
            aria-current={onAboutPage ? "page" : undefined}
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
