import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it } from "vitest";
import { brokenLinks } from "../src/check.ts";

let dir: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), "md-links-")); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

it("reports only relative links whose file is missing", () => {
  writeFileSync(join(dir, "guide.md"), "# Guide\n");
  const readme = join(dir, "README.md");
  writeFileSync(readme, "[ok](guide.md#install)\n[gone](missing.md)\n[web](https://example.com)\n");

  expect(brokenLinks(readme)).toEqual([{ target: "missing.md", line: 2 }]);
});
