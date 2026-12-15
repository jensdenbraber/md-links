import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { findLinks, isRelative, type Link } from "./links.ts";

/** The relative links in the Markdown file at `path` whose target file does not exist. */
export function brokenLinks(path: string): Link[] {
  return findLinks(readFileSync(path, "utf8"))
    .filter((link) => isRelative(link.target))
    .filter((link) => !existsSync(resolve(dirname(path), link.target.split("#")[0])));
}
