import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import type { Plugin } from "vite";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
}

const VIRTUAL_ID = "virtual:posts";
const RESOLVED_ID = "\0" + VIRTUAL_ID;
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---/;

function readPosts(contentDir: string): PostMeta[] {
  return fs
    .readdirSync(contentDir)
    .filter((file) => file.endsWith(".mdx"))
    .flatMap((file) => {
      const source = fs.readFileSync(path.join(contentDir, file), "utf8");
      const match = source.match(FRONTMATTER);
      if (!match) {
        throw new Error(`[posts] ${file} is missing frontmatter`);
      }
      const data = parse(match[1]) ?? {};
      if (data.published !== true) return [];

      for (const key of ["title", "description", "date"] as const) {
        if (!data[key]) {
          throw new Error(`[posts] ${file} is missing "${key}" in frontmatter`);
        }
      }

      return [
        {
          slug: file.replace(/\.mdx$/, ""),
          title: String(data.title),
          description: String(data.description),
          date: String(data.date),
          tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        },
      ];
    })
    .sort((a, b) => Number(b.date) - Number(a.date));
}

/**
 * Exposes published post metadata as `virtual:posts`, computed at build time
 * from the frontmatter in /content. The list page never has to load the MDX.
 */
export function postsPlugin(contentDir = path.resolve("content")): Plugin {
  return {
    name: "posts-manifest",
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },
    load(id) {
      if (id !== RESOLVED_ID) return;
      for (const file of fs.readdirSync(contentDir)) {
        if (file.endsWith(".mdx")) this.addWatchFile(path.join(contentDir, file));
      }
      return `export default ${JSON.stringify(readPosts(contentDir))};`;
    },
    hotUpdate({ file }) {
      if (!file.startsWith(contentDir)) return;
      const mod = this.environment.moduleGraph.getModuleById(RESOLVED_ID);
      if (mod) this.environment.moduleGraph.invalidateModule(mod);
    },
  };
}
