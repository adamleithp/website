import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import rehypePrism from "rehype-prism-plus";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig } from "vite";
import { postsPlugin } from "./plugins/posts.ts";
import remarkCodeImport from "./plugins/remarkCodeImport.ts";

export default defineConfig({
  server: { port: 1234 },
  resolve: { tsconfigPaths: true },
  plugins: [
    postsPlugin(),
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [
          remarkFrontmatter,
          remarkMdxFrontmatter,
          remarkGfm,
          remarkCodeImport,
        ],
        rehypePlugins: [[rehypePrism, { ignoreMissing: true }]],
      }),
    },
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
      },
      pages: [{ path: "/apps/dynamic-form-builder" }],
      sitemap: { enabled: true, host: "https://www.adamleithp.com" },
    }),
    viteReact({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
  ],
});
