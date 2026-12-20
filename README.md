# Juan Wang — Academic Website

Personal academic website for Juan Wang, MSW, PhD student in the College of Social Work, University of South Carolina.

Built with [Jekyll](https://jekyllrb.com/), which GitHub Pages builds automatically. Content (publications, presentations, teaching, awards, news) lives in plain-text YAML files in `_data/`, so most updates need no HTML.

- **To update content:** see [UPDATING.md](UPDATING.md).
- **Open questions and placeholders:** see [CONTENT_REVIEW.md](CONTENT_REVIEW.md).

## Site structure

| Page | File | Content source |
|---|---|---|
| Home | `index.html` | `_data/news.yml`, featured publications |
| About | `about.html` | `_data/about.yml`, `_data/awards.yml` |
| Research | `research.html` | `_data/projects.yml`, `_data/awards.yml` (grants) |
| Publications & Presentations | `publications.html` | `_data/publications.yml`, `_data/presentations.yml` |
| Teaching | `teaching.html` | `_data/teaching.yml` |
| Contact | `contact.html` | `_data/profile.yml` |

Name, email and profile links: `_data/profile.yml`. Navigation: `_data/navigation.yml`. Colours and fonts: top of `assets/css/style.css`.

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
