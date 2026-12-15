export interface Link {
  /** The target as written, e.g. `docs/guide.md#install`. */
  target: string;
  /** 1-based line the link is on. */
  line: number;
}

const INLINE_LINK = /\[[^\]]*\]\(([^)\s]+)\)/g;

/** Every inline Markdown link in `markdown`, in document order. */
export function findLinks(markdown: string): Link[] {
  return markdown.split(/\r?\n/).flatMap((text, i) =>
    [...text.matchAll(INLINE_LINK)].map((m) => ({ target: m[1], line: i + 1 })),
  );
}

/** True for a link to a file in the same tree: no scheme, no host and not a bare anchor. */
export function isRelative(target: string): boolean {
  return !/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target);
}
