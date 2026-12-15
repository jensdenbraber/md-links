# md-links

Finds broken relative links in a Markdown file.

```sh
node src/cli.ts README.md
```

Each broken link is printed as `file:line target`. The exit code is 0 when every link works, 1 when at
least one is broken and 2 when no file is given. Links to websites and bare anchors are skipped.

Requires Node 22.18 or later. `npm test` runs the tests, `npm run typecheck` checks the types.
