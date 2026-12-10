import { Suspense } from "react";
import PostsListing from "./posts-listing";

export default function PostsPage() {
  return (
    <Suspense fallback={<p className="page-status">Loading posts...</p>}>
      <PostsListing />
    </Suspense>
  );
}
