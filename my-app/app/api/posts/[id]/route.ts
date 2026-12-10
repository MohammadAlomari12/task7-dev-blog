import { authors, posts } from "../../../lib/mock-data";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const postId = Number(id);
  const post = posts.find((entry) => entry.id === postId);

  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(postId) || !post) {
    return Response.json({ error: "Post not found" }, { status: 404 });
  }

  return Response.json({
    ...post,
    author: authors.find((author) => author.id === post.authorId) ?? null,
  });
}
