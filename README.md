# Mansur OS

[Live site](https://brleader01.github.io/mansur-lab/) · [Desktop](https://brleader01.github.io/mansur-lab/#desktop) · [Tool library](https://brleader01.github.io/mansur-lab/#tools)

An AI-assisted personal portfolio and collection of local business tools. The app uses React, TypeScript, GSAP and local fonts. Command menu shortcut is / or Ctrl+K. Navigation uses URL fragments so project pages can be bookmarked on GitHub Pages.

## Project files

The source archive contains editable TSX, styles, lockfile, portrait, and a build script. Extract it and run npm ci and bash build.sh. Serve the generated dist directory using a static web server. Upload the contents of dist to the main branch root for GitHub Pages. Legacy HTML links forward to the current tool or demo. Loom runs in its own repository.

The portrait, resume and identity are specific to Mansur Ansari. Replace them before publishing a fork.

## Content management

Go to [site management](https://brleader01.github.io/mansur-lab/#admin) for GitHub management links. The link directory is public. GitHub enforces authenticated write permissions. Use the local draft editor or edit content.json on GitHub, review the diff and commit. Blank strings display the built-in text.

- intro and skill accept plain text with an optional English|Hindi separator.
- open sets freelance availability. rates is an array of optional hourly INR rates for cleanup, reporting and invoice matching. Zero hides the estimate for a service.
- links accepts pairs of project titles and public HTTPS links. news accepts pairs of titles and article bodies. Use arrays of two strings. Never enter credentials or private client information.
- Replace Mansur-Resume.pdf to update the public download. Keep the source copy current before rebuilding.

## Data handling

Tools run in browser memory. Export before navigating away. The site stores only display preferences and introduction state locally. Sample data is illustrative. The contact wizard opens an email draft with the details you entered. It has no server-side inbox or automatic sending. The site has no visitor tracking. GitHub repository traffic is separate from site traffic.

RowFix and PairCheck accept UTF-8 comma-separated values, up to 2 MB per upload, 10,000 rows and 100 columns. Review duplicates before deleting. PairCheck expects nonnegative amounts with up to two decimal places and case-sensitive IDs. Plotline requires a numeric column. Billfold provides simple invoices without GST. Verify results against the original records.

## Demo attribution

Mansur chose the business problems and visual direction. AI generated the implementation and fictional examples. The interactive sales example uses the same 192 rows as Loom. All comparisons use gross profit before overheads, with margin calculated from total gross profit divided by total sales.

## Contact

Visitors can copy a brief, save it as text, open an email draft or open Gmail. Choosing Gmail passes the brief to Gmail for a draft. Do not include private data.
