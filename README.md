# Juan Wang — Academic Website

Personal academic website for Juan Wang, MSW, PhD student in the College of Social Work, University of South Carolina.

Built with [Jekyll](https://jekyllrb.com/), which GitHub Pages builds automatically. Content (publications, presentations, teaching, awards, news) lives in plain-text YAML files in `_data/`, so most updates need no HTML.

- **To update content:** see [UPDATING.md](UPDATING.md).
- **Open questions and placeholders:** see [CONTENT_REVIEW.md](CONTENT_REVIEW.md).

## Site structure

The site is a single scrolling page (`index.html`). Each section is its own file in `_includes/sections/`, and the top menu scrolls smoothly to each one.

| Section | File | Content source |
|---|---|---|
| Intro | `_includes/sections/hero.html` | text in the file |
| Upcoming (rose band) | `_includes/sections/upcoming.html` | `_data/news.yml` |
| About | `_includes/sections/about.html` | bio text in the file; `_data/about.yml`, `_data/awards.yml` |
| Research | `_includes/sections/research.html` | text in the file; `_data/projects.yml`, `_data/awards.yml` (grants), reports in `_data/publications.yml` |
| Publications | `_includes/sections/publications.html` | `_data/publications.yml`, `_data/presentations.yml` |
| Teaching | `_includes/sections/teaching.html` | `_data/teaching.yml` |
| Contact (terracotta band) | `_includes/sections/contact.html` | `_data/profile.yml` |

To reorder or hide sections, edit the list in `index.html`. Menu items: `_data/navigation.yml`. Colours and fonts: the top of `assets/css/style.css`.

## Publishing on GitHub Pages

1. Merge this work into the repository's default branch.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, choose that branch and `/ (root)`, then **Save**.
3. After a minute or two the site appears at `https://junewang1999.github.io/Juan-Wang-CV/`.

For a shorter address (`https://junewang1999.github.io/`), rename the repository to `junewang1999.github.io` and set `baseurl: ""` in `_config.yml`.

## Previewing locally (optional)

Requires Ruby.

```bash
bundle install
```

```bash
bundle exec jekyll serve
```

Then open http://localhost:4000/Juan-Wang-CV/.
