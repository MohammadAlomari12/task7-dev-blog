import Link from "next/link";

export default function PostNotFound() {
  return (
    <section className="not-found-page">
      <p className="eyebrow">404 · ARTICLE NOT FOUND</p>
      <h1>Post not found</h1>
      <p>This post may have been moved or no longer exists.</p>
      <Link className="button-link" href="/posts">
        Back to posts
      </Link>
    </section>
  );
}
