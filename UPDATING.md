# How to update the website

Every update below is an edit to a text file. You can do it directly on GitHub
(open the file, click the pencil icon, edit, then "Commit changes"); the site
rebuilds itself within a few minutes.

YAML tips: keep the indentation exactly as in the existing entries (spaces, not tabs),
and wrap text containing a colon `:` in double quotes. Copying an existing entry
and editing it is the safest approach.

---

## Add a publication — `_data/publications.yml`

Copy a block and edit it. `status` controls which section it appears in:

| status | Appears under |
|---|---|
| `published` | Peer-reviewed publications (with volume, pages, DOI) |
| `in_press` | Peer-reviewed publications, shown as "(in press)" |
| `under_review` | Manuscripts under review |
| `report` | Reports (also shown on the Research page) |

```yaml
- status: published
  authors: "Wang, J., Seay, K. D."
  year: "2027"
  title: "Article title in sentence case"
  venue: "Journal Name"
  volume: "12"
  issue: "3"          # optional
  pages: "45–60"
  doi: "10.xxxx/xxxxx"   # becomes a clickable link
```

- Your name (`Wang, J.`) is **bolded automatically**.
- **When a paper is accepted:** change `under_review` → `in_press` and set `year: "in press"`.
- **When it is published:** change to `published`, add the year, volume, pages and DOI.
- Manuscripts in progress are intentionally not listed on the site. Add a paper once it is under review.
- Note: if the repository is public, everything in these files is visible on GitHub, so only add what you're happy to share.

## Add a presentation — `_data/presentations.yml`

Add new entries at the **top** (newest first). They're grouped by year automatically,
and anything dated in a future month gets an "Upcoming" label that disappears on its own afterward.

```yaml
- authors: "Wang, J., & Shapiro, C. J."
  year: 2027
  month: "November"
  title: "Presentation title"
  format: "Oral presentation"
  event: "Conference name"
  location: "City, ST"
```

## Add teaching — `_data/teaching.yml`

Add to `courses:` or `guest_lectures:` (newest first), following the existing pattern.

## Add a grant — `_data/awards.yml`

Grants appear in the Research section under "Funded Research".

## Update "Upcoming" — `_data/news.yml`

The rose band near the top of the page lists upcoming work only (presentations, talks, events), soonest first.
Give each item a `month: "YYYY-MM"`; it hides itself after that month ends, and the
whole list disappears if nothing upcoming remains. Use `*asterisks*` for italics.

## Research projects, service, memberships, skills

- Projects: `_data/projects.yml` (`current: true` → main list; otherwise "Earlier research")
- Education, awards, service, memberships and skills are intentionally not shown on the site.

## Change the photo or add academic profile links — `_data/profile.yml`

- Photo: upload a new image to `assets/img/` (square works best, about 480×480 px) and set `photo:` to its file name. Set `photo: ""` to hide it.

- Profiles: paste full URLs into `google_scholar`, `orcid`, `researchgate`, `linkedin` or `university_profile`. Links appear in the Contact section; blank ones stay hidden.

## Edit page text

The site is one page made of sections. Their prose (the intro, your bio, the research
overview, the teaching line) lives in `_includes/sections/`: `hero.html`, `about.html`,
`research.html`, `teaching.html` and `contact.html`. Edit the text between the `<p>` … `</p>` tags.

## Reorder, hide, or add sections

- Order of sections: the list of `include` lines in `index.html`.
- Menu items: `_data/navigation.yml` (each `id` must match a section's `id`).
- Long lists stay tidy automatically: presentations older than the two most recent
  years, and earlier research projects, sit behind "Earlier …" toggles.
