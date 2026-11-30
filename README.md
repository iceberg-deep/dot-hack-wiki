# FanOrbit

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

Franchise names and characters belong to their respective rights holders. The archive uses original summaries and artwork generated for FanOrbit. The [16-bit illustrations](public/assets/landing/) include a Gothic observatory for the FanOrbit homepage and individual banners for the four series.

<details>
<summary>Artwork prompts</summary>

#### FanOrbit observatory

```text
Create one original 16-bit pixel-art hero illustration for FanOrbit, an independent anime and video game fan archive. The picture is a single Gothic orbital observatory and reading room, an invented place that belongs to FanOrbit. At the center of the composition, a beautiful brass armillary floats over an open illustrated atlas on a broad stone-and-walnut chart table. The glowing nested rings and branching dotted star paths make an instantly legible focal point. In the very small foreground accents, a closed field notebook, a cartridge, and an unwound film reel help the archive feel used. Beyond tall arched windows, show a violet night sky and a tiny distant ringed moon. Use four distinct points of light naturally within the orbital paths: one amber, one ice-blue, one violet, one rose. The points are understated, like four destinations on the same map. Make the illustrated atlas visibly open with abstract pictorial map shapes, free of letters. Give the scene clear navigation-like lines in the armillary, warm lamplight on the book margins, cool indigo shadows, a restrained teal glow and stronger gold rim lights. Mostly midnight violet, ink blue and antique gold, with sea-glass and copper sparks. Coherent environment and perspective with strong depth, large pixel clusters, crisp stepped edges and limited dithering in the spirit of an original high-end 1990s 16-bit console RPG background. Designed to be compelling at 640x390; hero breaks cleanly at small scale. Wide landscape around 3:2. Keep the entire luminous orbit and open book roughly in the middle 70% of height, away from the top and bottom crop edges. Place the main orbit around 56% horizontally, and let the leftmost 15% be comparatively simple, dark stone for a subtle website edge fade. No text, signage, borders, watermark, panels, fake UI, recognizable proprietary characters, or exact existing scenes or assets.
```

#### Dragon Ball

```text
Original 16-bit title-screen scene for a FanOrbit fan archive website hero, wide landscape around 3:2. Original Dragon Ball editorial landscape. An amber Earth Four-Star Dragon Ball sits on a flat sun-warmed ochre rock. Show exactly FOUR separate bright red five-point stars clearly in a two-by-two square inside this one glass-orange sphere; no other balls. On a small sandy island at medium distance, Kame House is a pink clapboard cottage with a steep red tile roof and several short palms. Compose a new ocean-side view. Turquoise water and gold reflections, distant mountain shapes, peach and violet clouds. Orb and pink house are grouped near the middle and readable at preview size. No people. A single coherent, hand-pixeled environment in the visual language of high-end 1990s 16-bit console RPG backgrounds: clean large square pixel clusters, stepped silhouettes, restrained dithering and a limited rich palette, no smooth modern illustration or photography. Substantial depth, clear broad shapes. Keep principal features safely in the middle so the art works in a shallow 2:1 responsive crop. Artwork only, absolutely no lettering, logos, borders, fake UI or watermarks. Do not copy an existing game asset, screenshot, or scene composition.
```

#### Gundam

```text
Original 16-bit title-screen scene for a FanOrbit fan archive website hero, wide landscape around 3:2. Original Universal Century Gundam editorial scene. The original RX-78-2, in a FRONT THREE-QUARTER view, stands in an orbital maintenance hangar. White block armor and white V-fin antenna with red center housing, red chin, cobalt chest with two yellow vents, muted red waist accents, twin beam saber grips above shoulders. Two articulated charcoal mechanical hands hang naturally, centered exactly on their cuffs, sized in proportion to each of their forearms, both entirely visible against dark negative space. No catwalk in front of either hand. Behind it, curved limb of Earth, navy trusses and amber utility lamps. Keep helmet and both hands well within the frame, mid-distance. No action scene. A single coherent, hand-pixeled environment in the visual language of high-end 1990s 16-bit console RPG backgrounds: clean large square pixel clusters, stepped silhouettes, restrained dithering and a limited rich palette, no smooth modern illustration or photography. Substantial depth, clear broad shapes. Keep principal features safely in the middle so the art works in a shallow 2:1 responsive crop. Artwork only, absolutely no lettering, logos, borders, fake UI or watermarks. Do not copy an existing game asset, screenshot, or scene composition.
```

#### .hack

```text
Original 16-bit title-screen scene for a FanOrbit fan archive website hero, wide landscape around 3:2. Original .hack editorial scene inspired by The World at violet twilight. A blue Chaos Gate with a bright clear azure core and nested aged bronze circular ring assemblies floats just above a broad round stone dais, as seen from across a ruined violet cloister. Both dais and gate fully visible. The bright blue glow reflects in puddles on a stone path next to violet flowers. Dark lavender forest, threaded stars and two restrained warm lanterns. Gothic architecture, layered shadows, blue magic as the focal point. Gate and rings are near center. Invent the viewpoint and layout; no people. A single coherent, hand-pixeled environment in the visual language of high-end 1990s 16-bit console RPG backgrounds: clean large square pixel clusters, stepped silhouettes, restrained dithering and a limited rich palette, no smooth modern illustration or photography. Substantial depth, clear broad shapes. Keep principal features safely in the middle so the art works in a shallow 2:1 responsive crop. Artwork only, absolutely no lettering, logos, borders, fake UI or watermarks. Do not copy an existing game asset, screenshot, or scene composition.
```

#### Cyberpunk

```text
Original 16-bit pixel-art banner for FanOrbit's Cyberpunk homepage. A panoramic view of Cyberpunk 2077's Night City skyline from a raised rocky roadside lookout in the Nomad Badlands, just after sunset. The entire point of the scene is the city as seen from outside it. Let the skyline stretch as a broad, instantly readable silhouette across the middle distance, with a dense central group of narrow glass corporate towers including a tapered dark one, low horizontal-banded megablocks at the edges, and scattered cyan, rose, amber and white windows. Keep the towers large enough to read in a compact crop and cluster the key silhouettes in the central 65 percent. Muted purple desert haze and a small sliver of fading rust-colored light separate city from sky. Foreground clearly desert Nomad turf: uneven ochre sandstone on the lower edges, sparse dry scrub, curved worn dirt track leading toward the city outskirts, a few wind turbines in miniature on distant flats, and one rugged dusty low-profile Nomad utility truck parked near lower left, rendered as a small secondary accent with a couple of soft amber lights. No humans, weapons, battle, plot, labels or logos. Keep the foreground open so no truck or rock hides the skyline. Use a distinct western desert view and an original camera composition, no exact game screenshot or asset reproduction. Wide 3:2 with key skyline and visible foreground around the center safe area for short crops. Authentic 1990s 16-bit console RPG environmental pixel art, clearly stepped big square pixels, limited cobalt and plum shadows, warm ochre earth and disciplined luminous window color. Crisp expressive silhouettes and measured dithering, no photographic texture, vector flatness, black borders, UI or lettering.
```

Badlands references. [CD Projekt Red gameplay](https://www.cdprojekt.com/en/media/news/cyberpunk-2077-playstation-gameplay-released/) · [Nicolas Rudowski’s environment art](https://nicolasrudowski.artstation.com/projects/lxllJo)

</details>
