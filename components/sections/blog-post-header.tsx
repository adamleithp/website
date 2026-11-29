import { H1, H2, H3 } from "@/components/ui/typography";
import type { PostMeta } from "@/lib/posts";
import { BlogPostDate } from "./blog-post-date";
import { BlogPostTags } from "./blog-post-tags";

export function BlogPostHeader({
  post,
  variant = "page",
}: {
  post: PostMeta;
  variant?: "page" | "list";
}) {
  const isPage = variant === "page";
  return (
    <div className={isPage ? "space-y-3" : "space-y-1.5"}>
      <span className="block text-[11px] text-gray-500">
        <BlogPostDate date={post.date} />
      </span>
      {isPage ? (
        <H1 className="text-gray-100">{post.title}</H1>
      ) : (
        <H3 className="text-gray-100">{post.title}</H3>
      )}
      {isPage ? (
        <H2 className="text-xs text-gray-400 font-normal mt-0">
          {post.description}
        </H2>
      ) : (
        <p className="text-[11px] leading-5 text-gray-400">{post.description}</p>
      )}
      {isPage ? <BlogPostTags tags={post.tags} /> : null}
    </div>
  );
}
