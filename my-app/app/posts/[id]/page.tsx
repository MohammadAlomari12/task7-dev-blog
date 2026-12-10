import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { Author, Post } from "../../lib/mock-data";
import PostDetails from "./post-details";

export const instant = false;

type PostPageProps = {
  params: Promise<{ id: string }>;
};

type PostWithAuthor = Post & {
  author: Author | null;
};

export default async function PostPage({ params }: PostPageProps) {
  await connection();
  const { id } = await params;
  const postId = Number(id);

  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(postId)) {
    notFound();
  }

  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");

  if (!host) {
    return <PostLoadError message="Unable to determine the API host." />;
  }

  const forwardedProtocol = requestHeaders
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim();
  const protocol =
    forwardedProtocol === "https" || forwardedProtocol === "http"
      ? forwardedProtocol
      : process.env.NODE_ENV === "production"
        ? "https"
        : "http";
  const apiUrl = new URL(
    `/api/posts/${encodeURIComponent(id)}`,
    `${protocol}://${host}`,
  );

  let response: Response;
  try {
    response = await fetch(apiUrl, { cache: "no-store" });
  } catch (error) {
    return (
      <PostLoadError
        message={
          error instanceof Error ? error.message : "Unable to load this post."
        }
      />
    );
  }

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    return (
      <PostLoadError message={`Request failed with status ${response.status}.`} />
    );
  }

  let post: PostWithAuthor;
  try {
    post = await response.json();
  } catch (error) {
    return (
      <PostLoadError
        message={
          error instanceof Error ? error.message : "Unable to read post data."
        }
      />
    );
  }

  return <PostDetails post={post} />;
}

function PostLoadError({ message }: { message: string }) {
  return (
    <section className="page-status" role="alert">
      <h1>Post could not be loaded</h1>
      <p>{message}</p>
    </section>
  );
}
