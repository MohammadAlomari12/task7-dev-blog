export async function GET() {
  return Response.json({
    heading: "More about us",
    stats: [
      { value: "18", label: "posts published" },
      { value: "4", label: "authors" },
      { value: "6", label: "topics" },
      { value: "2024", label: "founded" },
    ],
    note: "Every post is reviewed by another team member before it goes live, and code samples are tested.",
  });
}
