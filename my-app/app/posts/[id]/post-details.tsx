import Image from "next/image";
import type { Author, Post } from "../../lib/mock-data";
import BackToPosts from "./back-to-posts";

type PostWithAuthor = Post & {
  author: Author | null;
};

export default function PostDetails({ post }: { post: PostWithAuthor }) {
  return (
    <article className="post-detail">
      <BackToPosts postId={post.id} />
      <Image
        className="post-detail__image"
        src={post.coverImage}
        alt=""
        width={1200}
        height={675}
        priority
        sizes="(max-width: 760px) 100vw, 900px"
      />
      <div className="post-detail__heading">
        <span className="category-pill">{post.category}</span>
        <h1>{post.title}</h1>
        <p className="post-detail__meta">
          {post.author && (
            <span
              className={`author-avatar author-avatar--${post.author.id}`}
              aria-hidden="true"
            >
              {post.author.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </span>
          )}
          {post.author?.name ?? "Author unavailable"}
          <span aria-hidden="true"> · </span>
          <time dateTime={post.createdAt}>
            {new Date(post.createdAt).toLocaleDateString("en", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </p>
      </div>
      <div className="post-detail__body">
        {post.body.split("\n").filter(Boolean).map((paragraph, index) => (
          <p key={`${index}-${paragraph}`}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
