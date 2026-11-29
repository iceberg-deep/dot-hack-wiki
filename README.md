# Series Archive

Linked fan wikis for Dragon Ball, Gundam, .hack, and Cyberpunk. Each franchise has its own homepage and categories. Search, timelines, news, and spoiler preferences work across the collection.

**[Read on Cloudflare Pages](https://dot-hack-wiki.pages.dev/)** · **[Read on GitHub Pages](https://iceberg-deep.github.io/dot-hack-wiki/)**

## Run it locally

Use Node.js 22 or later. The build has no package dependencies.

```sh
npm run check
npm run preview
```

Open [the local preview](http://127.0.0.1:4173/). The check builds the site and verifies internal links, assets, and the spoiler-safe search index.

## Contribute

Use **Edit on GitHub** on an article to propose a correction. Open an issue for missing topics or a spoiler that needs to be moved. Article content lives under [content](content/). See [franchises.mjs](content/franchises.mjs) for franchise homepages and [sources.mjs](content/sources.mjs) for citations.

- Put facts safe for a first playthrough in titles, summaries, and search aliases. Keep later story details in the article’s `spoiler` section with a point in the series after which it is safe to read.
- Establish canon with the work itself or an official creator or publisher source. Name the continuity and cite the edition or adaptation for details specific to it. Label community transcripts, player guides, and fan interpretations, and mark links that reveal plot details.
- Add links to relevant existing articles and run `npm run check` before opening a pull request.

## Hosting

GitHub Pages uses **GitHub Actions** as the publishing source. The included workflow builds and publishes every push to `main` after Pages is enabled in the repository settings.

Cloudflare Pages uses a **Direct Upload** project named `dot-hack-wiki`. To publish an update, check out `main` and run `npm run check` with `SITE_BASE` unset. In the project's Cloudflare dashboard, create a production deployment from the contents of `dist`. Select the folder or supply a ZIP with `index.html` at its root.

[GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Cloudflare Pages Direct Upload guide](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## Artwork and credits

Franchise names and characters belong to their respective rights holders. The archive uses original summaries and generated site artwork. [The collection banner](public/assets/series-archive.webp) shows an imagined orbital station. [The .hack banner](public/assets/the-world.webp) shows an imagined stone portal.

<details>
<summary>Artwork prompts</summary>

> Use case: stylized-concept. Create a cinematic ultra-wide 3:1 concept-art banner for an independent fan encyclopedia about anime and video-game franchises. Scene: a solitary colossal ring-shaped orbital archive station in the upper-right, seen through layered transparent data projections with small geometric constellation links, ancient stone steps and modern observation platforms below, distant blue planets and dusty atmosphere. Original environment, realistic 3D lighting and materials, fine details and strong depth. A muted sapphire, slate and cool indigo color grade with warm amber lights at the station rim. Keep left 48 percent almost black with a soft low-detail gradient for HTML heading. Bright and crisp details concentrated around far right center. Key subject fits within middle vertical band for standard narrow website crop. No people, no recognizable brands, no copied franchise characters, props or graphics, no letters, no numbers, no watermark, no labels or UI text.

> Use case: stylized-concept. Create a single ultra-wide cinematic background illustration for the homepage of an original fan-maintained wiki about a fictional, networked fantasy world. A monumental open circular portal formed from cracked stone and luminous sea-green circuitry stands at the far center-right of a ruined Gothic cathedral inside a simulated world. Teal light spills on the wet dark stone courtyard, scattered thin scan-line particles and glasslike digital fragments, dimensional naturalistic 3D concept art, sharp well-defined architectural details. Color grade nearly black green-blue shadows, luminous jade and pale mint highlights, subtle deep teal atmosphere, no pink or purple. Left 42% has diffuse dim fog and minimal detail for readable HTML title, right 58% shows architecture and ring, no people, no faces, no characters or recognizable IP assets, no text or writing, no logos, no ornamental border. Wide landscape with key elements contained in the middle height so the image works in a shallow panoramic crop. Intended for an editorial fan wiki, dramatic and readable, avoid a neon overpowering the whole scene.

</details>
