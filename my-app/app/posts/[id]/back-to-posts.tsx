"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

export default function BackToPosts({ postId }: { postId: number }) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const storageKey = `devblog:post-return:${postId}`;
    const returnUrl = window.sessionStorage.getItem(storageKey);

    if (returnUrl && (returnUrl === "/posts" || returnUrl.startsWith("/posts?"))) {
      event.preventDefault();
      window.sessionStorage.removeItem(storageKey);
      router.push(returnUrl);
    }
  }

  return (
    <Link className="back-link" href="/posts" onClick={handleClick}>
      ← All posts
    </Link>
  );
}
