/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_POSTHOG_KEY?: string;
  readonly VITE_POSTHOG_HOST?: string;
}

declare module "virtual:posts" {
  import type { PostMeta } from "../plugins/posts";
  const posts: PostMeta[];
  export default posts;
}

declare module "*.mdx" {
  import type { MDXContent } from "mdx/types";
  export const frontmatter: Record<string, unknown>;
  const Component: MDXContent;
  export default Component;
}
