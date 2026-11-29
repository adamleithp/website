import fs from "fs";
import path from "path";
import type { Root } from "mdast";
import { visit } from "unist-util-visit";

/**
 * Replaces the body of fenced code blocks that carry a `filepath="..."` meta
 * with the contents of that file (relative to the project root).
 */
export default function remarkCodeImport() {
  return (tree: Root) => {
    visit(tree, "code", (node) => {
      const filePath = node.meta?.match(/filepath="(.+?)"/)?.[1];
      if (!filePath) return;

      const fullPath = path.join(process.cwd(), filePath);
      if (!fs.existsSync(fullPath)) {
        throw new Error(`[remarkCodeImport] File not found: ${filePath}`);
      }
      node.value = fs.readFileSync(fullPath, "utf8").trimEnd();
    });
  };
}
