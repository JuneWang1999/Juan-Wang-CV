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
- **Home page:** add `featured: true` to any entry to show it under "Featured publications" on the home page; remove the line to take it off.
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

## Add an award, fellowship, or grant — `_data/awards.yml`

`honors:` appear on the About page; `grants:` appear on the Research page under "Funded research".

## Update "Upcoming" — `_data/news.yml`

The home page lists upcoming work only (presentations, talks, events), soonest first.
Give each item a `month: "YYYY-MM"`; it hides itself after that month ends, and the
whole list disappears if nothing upcoming remains. Use `*asterisks*` for italics.

## Research projects, service, memberships, skills

- Projects: `_data/projects.yml` (`current: true` → main list; otherwise "Earlier research")
- Education, service, memberships, skills: `_data/about.yml`

## Add academic profile links — `_data/profile.yml`

- Profiles: paste full URLs into `google_scholar`, `orcid`, `researchgate`, `linkedin` or `university_profile`. Links appear in the footer and on the Contact page; blank ones stay hidden.

## Edit page text

The prose on each page (introductions, research themes, bio) is in the page files
at the top level: `index.html`, `about.html`, `research.html`, `teaching.html`, `contact.html`.
Edit the text between the `<p>` … `</p>` tags.

## Add or remove a page in the menu

Edit `_data/navigation.yml`.
