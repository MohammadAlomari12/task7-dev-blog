import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import { Suspense } from "react";
import SiteNav from "./shared/site-nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dev Blog",
  description: "Practical ideas and stories from software developers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={geistSans.variable}>
        <Suspense
          fallback={
            <header className="site-header">
              <div className="site-header__inner">
                <Link className="site-brand" href="/posts">
                  <span>dev<span className="site-brand__accent">blog</span></span>
                </Link>
                <nav className="site-nav" aria-label="Main navigation">
                  <Link className="site-nav__link" href="/posts">Posts</Link>
                  <Link className="site-nav__link" href="/about">About</Link>
                </nav>
              </div>
            </header>
          }
        >
          <SiteNav />
        </Suspense>
        <main className="site-main">{children}</main>
        <footer className="site-footer">
          <div className="site-footer__inner">
            <span>© 2026 devblog</span>
            <nav className="site-footer__nav" aria-label="Footer navigation">
              <Link href="/posts">Posts</Link>
              <Link href="/about">About</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
