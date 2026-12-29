# quartz website

Static homepage for quartz-os.org. Open index.html directly for a preview.
The original public essay lives at /contribute/. Its historical repository
links may be stale. The old diagram and Markdown links returned 404 and
are omitted. Legacy section bookmarks are forwarded by legacy.js.

Netlify publishes the root of main without a build step. Repositories links to GitHub until the VPS serves depot.

## The quartz Book

Edit chapters in the quartz checkout under `docs/book`. The page template belongs here. From the quartz checkout, regenerate the static edition before publishing a documentation change.

```text
cargo run --locked -q -p quartz-qdoc -- docs/book html ../website/book/page.in ../website/book/index.html
```
