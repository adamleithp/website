import type { MDXContent } from "mdx/types";
import posts from "virtual:posts";

export type { PostMeta } from "../plugins/posts";

// Each post compiles to its own chunk at build time; nothing is fetched or
// parsed at runtime.
const loaders = import.meta.glob<MDXContent>("/content/*.mdx", {
  import: "default",
});

const loaded = new Map<string, MDXContent>();
const pending = new Map<string, Promise<MDXContent>>();

export function getAllPosts() {
  return posts;
}

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function loadPostContent(slug: string): Promise<MDXContent> {
  const existing = pending.get(slug);
  if (existing) return existing;

  const loader = loaders[`/content/${slug}.mdx`];
  if (!loader) {
    return Promise.reject(new Error(`No content found for post "${slug}"`));
  }

  const promise = loader().then(
    (Content) => {
      loaded.set(slug, Content);
      return Content;
    },
    (error) => {
      // Allow a retry from the error boundary.
      pending.delete(slug);
      throw error;
    },
  );
  pending.set(slug, promise);
  return promise;
}

export function getLoadedPostContent(slug: string) {
  return loaded.get(slug);
}
