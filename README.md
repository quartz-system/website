# quartz website

Static homepage for quartz-os.org. Open index.html directly for a preview.
The original public essay lives at /contribute/. Its historical repository
links may be stale. The old diagram and Markdown links returned 404 and
are omitted. Legacy section bookmarks are forwarded by legacy.js.

Netlify publishes the root of main without a build step. Repositories links to GitHub until the VPS serves depot.

## qdoc

The Book explains the mental model. The other sets provide the reference manuals. Edit the source in the quartz checkout, then regenerate the HTML from that checkout. The docs hostname serves the index in docs/ using the same Netlify deployment.

```text
cargo run --locked -q -p quartz-qdoc -- docs/book html ../website/docs/page.in ../website/book/index.html
cargo run --locked -q -p quartz-qdoc -- docs/agate html ../website/docs/page.in ../website/agate/index.html
cargo run --locked -q -p quartz-qdoc -- docs/mica html ../website/docs/page.in ../website/mica/index.html
cargo run --locked -q -p quartz-qdoc -- docs/libquartz html ../website/docs/page.in ../website/libquartz/index.html
cargo run --locked -q -p quartz-qdoc -- docs/quartz html ../website/docs/page.in ../website/quartz/index.html
```
