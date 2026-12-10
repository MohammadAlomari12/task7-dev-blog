import { NextResponse } from "next/server";
import { authors, posts } from "../lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search")?.trim().toLowerCase();
  const authorId = searchParams.get("authorId");

  let filteredPosts = [...posts];

  if (category && category !== "All") {
    filteredPosts = filteredPosts.filter((post) => post.category === category);
  }

  if (search) {
    filteredPosts = filteredPosts.filter((post) =>
      post.title.toLowerCase().includes(search),
    );
  }

  if (authorId) {
    filteredPosts = filteredPosts.filter(
      (post) => String(post.authorId) === authorId,
    );
  }

  const result = filteredPosts.map((post) => ({
    ...post,
    author: authors.find((author) => author.id === post.authorId) ?? null,
  }));

  return NextResponse.json(result);
}