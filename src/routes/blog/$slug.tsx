import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Suspense, use } from "react";
import { BlogPostHeader } from "@/components/sections/blog-post-header";
import { mdxComponents } from "@/components/sections/markdown-components";
import { NotFound } from "@/components/sections/not-found";
import { getLoadedPostContent, getPost, loadPostContent } from "@/lib/posts";
import { pageMeta, siteConfig } from "@/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    // Resolve the compiled MDX chunk before render so prerendered HTML
    // contains the full article (no suspense fallback).
    await loadPostContent(post.slug);
    return { post };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageMeta({
          title: `${loaderData.post.title} | ${siteConfig.name}`,
          description: loaderData.post.description,
          path: `/blog/${loaderData.post.slug}`,
          type: "article",
        })
      : { meta: [{ title: `Not found | ${siteConfig.name}` }] },
  component: PostPage,
  notFoundComponent: () => (
    <NotFound message="That post doesn't exist or hasn't been published." />
  ),
});

function PostContent({ slug }: { slug: string }) {
  // On the server (and after client navigation) the loader already resolved
  // the chunk. During hydration we suspend until it arrives, which keeps the
  // server HTML in place instead of flashing a fallback.
  const Content = getLoadedPostContent(slug) ?? use(loadPostContent(slug));
  return <Content components={mdxComponents} />;
}

function PostPage() {
  const { post } = Route.useLoaderData();

  return (
    <article className="container py-12 sm:py-16 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-300"
      >
        <ArrowLeft size={12} /> Back
      </Link>
      <BlogPostHeader post={post} variant="page" />
      <div className="text-gray-200">
        <Suspense fallback={null}>
          <PostContent slug={post.slug} />
        </Suspense>
      </div>
    </article>
  );
}
