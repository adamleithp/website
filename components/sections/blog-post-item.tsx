import { Link } from "@tanstack/react-router";
import type { PostMeta } from "@/lib/posts";
import { BlogPostHeader } from "./blog-post-header";

export function BlogPostItem({ post }: { post: PostMeta }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="block -mx-3 rounded-md px-3 py-3 transition-colors hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
    >
      <BlogPostHeader post={post} variant="list" />
    </Link>
  );
}
