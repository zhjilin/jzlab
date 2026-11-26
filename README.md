# JZ LAB — minimal Jekyll source

A compact Jekyll site adapted from the approved website and workspace previews. Plain HTML, CSS and JavaScript; no Node build, JavaScript framework, theme, CMS subscription or backend is required for the included prototype.

## Included

- Dark research page with the NASA / Kimiya Yui Earth image and translucent topic panels.
- RNA-shaped Z and the small I inside the logo A.
- Animated binary header containing only 0 and 1, with reduced-motion support.
- Highlight: scrollable/draggable year chain, authorship colors, enlarged selected year, and expandable paper figures.
- Separate Publications page with all 28 recorded ORCID works, ordered newest first.
- 27 paper figure images from the current preview. The Methods in Molecular Biology chapter has no supplied figure and remains a text entry.
- Compact Team page, PI biography, the approved five-student roster, and lab updates.
- The Lab workspace (private projects, reports, protocols, wiki) is **not** in this repository. It is hosted separately in WorkBuddy and requires authorisation; this package contains only the public website.

## Build files

Everything the Jekyll build needs is committed at the repository root:

| File / folder | Purpose |
|---|---|
| `Gemfile` | Declares `jekyll ~> 4.4.1` and `webrick ~> 1.9` |
| `Gemfile.lock` | Pinned resolution: Jekyll 4.4.1 and 36 gems total; platforms `ruby`, `x86_64-linux`, `aarch64-linux`, `arm64-darwin` |
| `_config.yml` | Site URL, permalinks, kramdown, and the exclude list (`Gemfile`, `Gemfile.lock`, `vendor`, `.bundle`, `README.md`, `CREDITS.md`, `amplify.yml`, caches) |
| `amplify.yml` | Amplify build spec: Bundler 2.6.9 → `bundle install` → `JEKYLL_ENV=production bundle exec jekyll build` → publish `_site` |
| `_layouts/default.html` | Single layout used by all pages (`front matter: layout: default`) |
| `_includes/*.html` | `header`, `footer`, `research`, `news-item`, `date` |
| `_data/*.yml` | `site`, `publications`, `team`, `news` — all content data |
| `index.html`, `publications.html`, `team.html`, `404.html`, `sitemap.xml` | Pages with front matter (`404.html` → `/404.html`, `sitemap.xml` → `/sitemap.xml`) |
| `assets/` | CSS, JS, favicon, portraits and paper figures referenced with `relative_url` |

No `_plugins/`, `_sass/`, Node build or theme gem is required. `_site/`, `vendor/` and `.jekyll-cache/` are git-ignored.

## Local preview

Use Ruby 3.1 or newer (verified on Ruby 3.2.3), then run in this folder:

```sh
gem install bundler -v 2.6.9 --no-document
bundle install
bundle exec jekyll serve
```

Open `http://127.0.0.1:4000`. A local production build is:

```sh
JEKYLL_ENV=production bundle exec jekyll build
```

The compiled website is written to `_site/`. `Gemfile.lock` is committed on purpose so the Amplify build resolves exactly the versions that were tested. If you edit `Gemfile`, refresh the lock with `bundle lock --add-platform x86_64-linux` and commit it together with the change.

## AWS Amplify Hosting

For GitHub deployment:

1. Put these source files at the root of the repository/branch Amplify builds, alongside `Gemfile`, `Gemfile.lock` and `amplify.yml`.
2. Keep or select an Amplify build environment with Ruby 3.1 or newer. The supplied build file assumes Ruby is installed; it pins Bundler 2.6.9, matching `BUNDLED WITH` in `Gemfile.lock`.
3. Amplify runs `bundle install`, then `JEKYLL_ENV=production bundle exec jekyll build`, and publishes `_site/`.
4. Keep `url: https://jzlab.net` and `baseurl: ""` in `_config.yml` for the existing root-domain deployment.
5. These are real pages at `/`, `/publications/`, `/team/` and `/404.html`. Remove any existing catch-all SPA rewrite to `/index.html`; it would hide these pages. A normal custom 404 rule can remain. The `/workspace/` route was removed — the workspace is a separate WorkBuddy page.

The source ZIP is for a repository build. Amplify's manual drag-and-drop deployment expects **compiled files**, not Jekyll source. For manual deployment, build locally and upload the separate `jzlab-amplify-site.zip`, whose root contains `index.html`.

If your repository contains other Jekyll pages or plugins, merge deliberately rather than leaving old conflicting files in the build root. This package does not modify your current GitHub repository or AWS deployment.

## Where to edit

| Content | Source |
|---|---|
| Research statement/topic presentation | `_includes/research.html` |
| Publications, figure links and authorship roles | `_data/publications.yml` |
| Student roster | `_data/team.yml` |
| Lab updates | `_data/news.yml` |
| Profile, email, map and image paths | `_data/site.yml` |
| Layout/navigation/footer | `_layouts/default.html`, `_includes/header.html`, `_includes/footer.html` |
| Public styling/animation | `assets/css/site.css`, `assets/js/site.js` |

Public YAML edits are published through the normal Amplify build.

## Repository scope

This repository is the public website only. The Lab workspace — private projects, daily reports, protocols, computing notes, datasets and literature wiki — lives in WorkBuddy at a separate, authorised URL, and no workspace data, credentials or private pages are stored here.

Google Fonts are optional external resources; system-font fallbacks work if they cannot load. Images are packaged locally. Source and credit information is retained in `CREDITS.md` and `_data/publications.yml`.
