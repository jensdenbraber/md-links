#!/usr/bin/env node
import { brokenLinks } from "./check.ts";

const path = process.argv[2];
if (!path) {
  console.error("usage: md-links <file.md>");
  process.exit(2);
}

const broken = brokenLinks(path);
for (const link of broken) console.log(`${path}:${link.line} ${link.target}`);
process.exitCode = broken.length ? 1 : 0;
