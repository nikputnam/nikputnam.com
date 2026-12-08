# nikputnam.com

Personal site, built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages.

## Working on the site

```sh
npm install      # once
npm start        # preview at http://localhost:8081, reloads as you edit
npm run build    # build the site into _site/ exactly as it will be published
```

Pushing to `main` publishes the site (see `.github/workflows/deploy.yml`).

## Where things live

| What | File |
| --- | --- |
| Name, tagline, email, links | `src/_data/site.json` |
| Statement, bio, selected exhibitions | `src/about.md` |
| Work categories | `src/_data/categories.json` |
| Projects | `src/work/<project-name>/index.md` |
| Styles | `src/assets/css/style.css` |
| Page templates | `src/_includes/` |

## Adding a project

1. Make a folder in `src/work/`. Its name becomes the address:
   `src/work/tea-bowls/` is published at `nikputnam.com/work/tea-bowls/`.
2. Put the photos in that folder at full size. They are resized automatically.
3. Add an `index.md` in the folder:

```md
---
title: "Tea bowls"
year: 2026
categories: [functional]        # any of: functional, sculpture, software, machines
materials: "Stoneware, ash glaze"
dimensions: "8 × 12 × 12 cm"
cover: bowls-01.jpg             # square-cropped thumbnail on the work page
coverAlt: "Three tea bowls on a shelf"
images:
  - src: bowls-01.jpg
    alt: "Three tea bowls on a shelf"
    caption: "Optional caption"
  - src: bowls-02.jpg
    alt: "Detail of the glaze surface"
links:                          # optional
  - label: Source code
    url: https://github.com/…
order: 1                        # optional; lower numbers come first
draft: true                     # optional; see below
---

A paragraph or two about the project.
```

Only `title`, `year` and `categories` are needed; leave out anything that doesn't apply.

`coverPosition: "50% 100%"` (optional) shifts which part of the cover photo the square
thumbnail shows: the two numbers are left-to-right and top-to-bottom.

For a longer project, replace `images` with `sections` to group photos under headings.
`columns` puts a group's photos side by side on wide screens:

```yaml
sections:
  - heading: "Mechanism"
    text: "Optional sentence introducing the group."
    columns: 2
    images:
      - src: mechanism-01.jpg
        alt: "Close-up of the joint"
        caption: "Optional caption"
```

A video goes in the same lists as photos. Convert it to `.mp4` first, save one frame
as a `-poster.jpg` file to show before it plays, and put both in the project folder:

```yaml
images:
  - video: clip.mp4
    poster: clip-poster.jpg
    alt: "What the video shows"
    caption: "Optional caption"
```

For a large set of small images (pattern samples, test tiles), use `tiles: true` in place
of `columns` to show them as a dense mosaic.

Projects are listed by their `order` number, lowest first. The existing ones are numbered in tens (10, 20, 30…) so a project can be moved or slotted in between without renumbering the rest. A project with no `order` goes after all the numbered ones, newest first.

## Drafts

A project with `draft: true` appears in `npm start` but is left out of the published site.
The four `example-*` projects are drafts; delete them once real projects are in.
