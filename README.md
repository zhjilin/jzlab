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
- Workspace local demo: two demo accounts, equal project/report columns, editable projects, calendar/list reports, dated per-student journals, JSON import/export, differing-date review, field merge, import cancellation, and the three wiki tabs.
- Wiki editors for protocol creator/curator/dates, computing notes, MoRNiNG/dataset records and literature summaries. A Consensus request can be prepared and copied into Consensus manually.

## Local preview

Use Ruby 3.1 or newer, then run in this folder:

```sh
gem install bundler -v 2.6.9 --no-document
bundle install
bundle exec jekyll serve
```

Open `http://127.0.0.1:4000`. A local production build is:

```sh
JEKYLL_ENV=production bundle exec jekyll build
```

The compiled website is written to `_site/`. A platform-specific lockfile is deliberately not supplied; `bundle install` resolves the dependencies for the build machine. Commit the generated lockfile after a successful build on your chosen deployment environment if you want to pin that environment's dependencies.

## AWS Amplify Hosting

For GitHub deployment:

1. Put these source files at the root of the repository/branch Amplify builds, alongside `Gemfile` and `amplify.yml`.
2. Keep or select an Amplify build environment with Ruby 3.1 or newer. The supplied build file assumes Ruby is installed; it uses Bundler 2.6.9.
3. Amplify runs `bundle install`, then `JEKYLL_ENV=production bundle exec jekyll build`, and publishes `_site/`.
4. Keep `url: https://jzlab.net` and `baseurl: ""` in `_config.yml` for the existing root-domain deployment.
5. These are real pages at `/`, `/publications/`, `/team/` and `/workspace/`. Remove any existing catch-all SPA rewrite to `/index.html`; it would hide these pages. A normal custom 404 rule can remain.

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
| Workspace prototype | `workspace.html`, `assets/css/workspace.css`, `assets/js/workspace.js` |

Public YAML edits are published through the normal Amplify build. News/reference edits made in the workspace demo are stored locally and do not modify these public YAML files.

## Workspace scope

Demo accounts are `student-a` and `student-b`, both with password `preview`. This client-side check demonstrates the interface; **it is not secure authentication**. Each demo journal is stored under a separate browser-storage key and exports as one `<student>-reports.json` file. Wiki/project demo edits are shared only within the same browser and website origin.

Data is not synchronized between devices or students. Browser data can be cleared or inspected by anyone using that browser. Use sample data in this prototype and export anything you want to keep. Real private student reports require server-enforced accounts and permissions, such as the previously discussed Supabase setup.

Imports accept the current version-1 `{studentId, entries}` journal format and the earlier `{student, reports}` demo format. New dates are added; identical dates are skipped; differing dates prompt for keep, replace, or field-level merge. Changes are staged until all conflicts are resolved; cancelling leaves the journal unchanged.

The Consensus button prepares a copyable research request and opens the service. It does not call a paid research API or generate a summary automatically. Curator-reviewed text can be pasted into the editor.

The `read()` / `remember()` functions in `assets/js/workspace.js` are the small storage boundary to replace when connecting a backend. Add authenticated ownership checks to the backend, not just to the UI.

Google Fonts are optional external resources; system-font fallbacks work if they cannot load. Images are packaged locally. Source and credit information is retained in `CREDITS.md` and `_data/publications.yml`.
