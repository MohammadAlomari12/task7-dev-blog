import { authors } from "../../lib/mock-data";

export async function GET() {
  return Response.json({
    intro:
      "devblog is a small blog where our team shares what we learn about CSS, React, TypeScript, testing and performance.",
    authors,
  });
}
