import { authors, categories, posts } from "../../lib/mock-data";

const pageSize = 6;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search =
    (searchParams.get("q") ?? searchParams.get("search"))
      ?.trim()
      .toLowerCase() ?? "";
  const category = searchParams.get("category") ?? "";
  const authorId = searchParams.get("authorId") ?? "";
  const requestedPage = Number(searchParams.get("page") ?? "1");

  if (category && !categories.some((knownCategory) => knownCategory === category)) {
    return Response.json({ error: "Unknown category filter." }, { status: 400 });
  }

  if (
    authorId &&
    (!/^[1-9]\d*$/.test(authorId) ||
      !authors.some((author) => author.id === Number(authorId)))
  ) {
    return Response.json({ error: "Unknown author filter." }, { status: 400 });
  }

  const matchingPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(search);
    const matchesCategory = !category || post.category === category;
    const matchesAuthor = !authorId || String(post.authorId) === authorId;

    return matchesSearch && matchesCategory && matchesAuthor;
  });

  const totalCount = matchingPosts.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, totalPages)
      : 1;
  const start = (page - 1) * pageSize;
  const pagePosts = matchingPosts.slice(start, start + pageSize);

  return Response.json({
    posts: pagePosts.map((post) => ({
      ...post,
      author: authors.find((author) => author.id === post.authorId) ?? null,
    })),
    authors,
    categories,
    page,
    pageSize,
    totalCount,
    totalPages,
  });
}
