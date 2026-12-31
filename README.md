# quartz website

Open index.html in a browser or serve this directory as a static site. No build step or runtime dependencies.

The field guide introduces the development tree. Check demo commands against quartz/README.md before publishing. The offline reference lives in quartz/docs/reference. Do not advertise archived downloads as current builds.

## Release checklist

When a user-visible feature changes, check the homepage, field guide, Book, comparison and qdoc index against the matching quartz revision. Distinguish local proof, public availability and planned work. For gems, run the archive proof with the framework checkout and check the signed flow separately. Keep the file users copy distinct from the directory they inspect. Check links and the deployed pages after pushing main.

The quartz Design Manual is self-contained. From this directory, refresh it with `cp ../quartz/docs/reference/design.html docs/design.html` and verify with `cmp ../quartz/docs/reference/design.html docs/design.html` before publishing.

Keep the six main destinations in the same order on the homepage, download, journal, project, guide, comparison, store and qdoc pages. The static header uses mast.css and a native Menu disclosure. Serve mast.css and mark.svg at the root of each host. The homepage also needs monitor.svg, folder.svg and the store screenshot under store/apps/xonotic/. Check the mobile menu, repository instructions and download URLs when changing a release.

The store and qdoc share style.css, mast.css and publication.css. The store also needs gem.svg, store.css and reviews.js. Keep its release and review endpoints on the store origin. qdoc uses docs/reading.css and docs/handbook.svg. Open docs/index.html directly to check local navigation. Keep archive labels and stable chapter IDs when updating earlier manuals.

Use `icons/quartz.svg` for the dimensional application icon, `mark.svg` for the wordmark and site icon, and `icons/quartz-symbolic.svg` for single-color controls. Keep the same upright silhouette at every size.

On the VPS, preserve the relative symlinks for stormkeep.jpg and the store's shared assets. The main host redirects /store/ to the store homepage. Keep services/ outside the document root and preserve the store's linux-preview-* links when exchanging site directories.
