# .hack Archive

An independent fan wiki for the .hack games, anime, characters, and setting. The site includes article search, a series timeline, franchise news, and spoiler-safe guides.

**[Read the wiki on GitHub Pages](https://iceberg-deep.github.io/dot-hack-wiki/)**

## Run it locally

Use Node.js 22 or later. The build has no package dependencies.

```sh
npm run check
npm run preview
```

Open [the local preview](http://127.0.0.1:4173/). The check builds the site and verifies internal links, assets, and the spoiler-safe search index.

## Contribute

Use **Edit on GitHub** on an article to propose a correction. Open an issue for missing topics or a spoiler that needs to be moved. Article content lives under [content](content/), citations are in [sources.mjs](content/sources.mjs), and category, timeline, and news data are in [index.mjs](content/index.mjs).

- Put facts safe for a first playthrough in titles, summaries, and search aliases. Keep later story details in the article’s `spoiler` section with a point in the series after which it is safe to read.
- Cite publisher statements or the work itself when available. Mark walkthroughs and transcripts as player references and mark links that can reveal plot details.
- Add links to relevant existing articles and run `npm run check` before opening a pull request.

## Hosting

GitHub Pages uses **GitHub Actions** as the publishing source. The included workflow builds and publishes every push to `main` after Pages is enabled in the repository settings.

Cloudflare Pages can build the same repository using **Workers & Pages → Create → Pages → Import an existing Git repository**. Use the `main` production branch, framework preset **None**, build command `npm run check`, and output directory `dist`. Leave the root directory at the repository root. Use Node.js 22 or later for the build. Cloudflare then rebuilds the site from pushes to `main`.

[GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Cloudflare Pages Git integration guide](https://developers.cloudflare.com/pages/get-started/git-integration/)

## Artwork and credits

.hack and related names belong to their respective rights holders. The wiki uses original summaries. [The homepage artwork](public/assets/the-world.webp) was generated for this project and shows an imagined stone portal, without depicting any canonical character or place.

<details>
<summary>Artwork prompt</summary>

> Use case: stylized-concept. Create a single ultra-wide cinematic background illustration for the homepage of an original fan-maintained wiki about a fictional, networked fantasy world. A monumental open circular portal formed from cracked stone and luminous sea-green circuitry stands at the far center-right of a ruined Gothic cathedral inside a simulated world. Teal light spills on the wet dark stone courtyard, scattered thin scan-line particles and glasslike digital fragments, dimensional naturalistic 3D concept art, sharp well-defined architectural details. Color grade nearly black green-blue shadows, luminous jade and pale mint highlights, subtle deep teal atmosphere, no pink or purple. Left 42% has diffuse dim fog and minimal detail for readable HTML title, right 58% shows architecture and ring, no people, no faces, no characters or recognizable IP assets, no text or writing, no logos, no ornamental border. Wide landscape with key elements contained in the middle height so the image works in a shallow panoramic crop. Intended for an editorial fan wiki, dramatic and readable, avoid a neon overpowering the whole scene.

</details>
