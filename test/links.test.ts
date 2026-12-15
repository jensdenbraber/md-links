import { describe, expect, it } from "vitest";
import { findLinks, isRelative } from "../src/links.ts";

describe("findLinks", () => {
  it("returns each inline link with its line", () => {
    expect(findLinks("# Title\n\n[a](a.md) and [b](b.md#x)\n")).toEqual([
      { target: "a.md", line: 3 },
      { target: "b.md#x", line: 3 },
    ]);
  });

  it("counts lines in a CRLF file", () => {
    expect(findLinks("one\r\n[a](a.md)")).toEqual([{ target: "a.md", line: 2 }]);
  });
});

describe("isRelative", () => {
  it.each(["guide.md", "./guide.md", "../README.md#top"])("accepts %s", (target) => {
    expect(isRelative(target)).toBe(true);
  });

  it.each(["https://example.com", "mailto:a@example.com", "//example.com", "#top"])("rejects %s", (target) => {
    expect(isRelative(target)).toBe(false);
  });
});
