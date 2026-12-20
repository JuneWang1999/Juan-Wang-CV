# Content review: discrepancies, placeholders, and decisions

Please review these items before publishing. Everything on the site comes from the
short bio and the CV (dated 12/18); nothing was added from outside sources.

## 1. Differences between the short bio and the CV (please clarify)

| # | Short bio | CV | What the site does now |
|---|---|---|---|
| 1 | Research interests: "early childhood **expulsion and suspension** practices, **mental health consultation**, and **positive parenting program**" | Research interests: "early childhood education **workforce well-being**; **professional supports** for early childhood educators; **exclusionary discipline**; **adverse childhood experiences**; **home-based child care**; **child and family policy**" | Combines both lists. Which list should lead? The bio doesn't mention workforce well-being or ACEs, and the CV's interests don't list mental health consultation or parenting programs. |
| 2 | "positive parenting program" (singular, lowercase) | Lists "Brief Triple P" and "evidence-based parenting" work | The site says "positive parenting programs" (plural, generic). Did you mean Triple P – Positive Parenting Program specifically? If so, the name could be stated. |
| 3 | "rich background in early childhood education systems within diverse cultural contexts" | The CV has no early childhood education role, teaching position or project outside the U.S. (the China-based projects deal with grass-roots social conflict, child welfare policy history, and agricultural migrants) | The site keeps the bio's wording, because it is your own statement. Consider adding a supporting detail, or softening the wording. |
| 4 | "MSW in 2023 from Renmin University of China" | "M.S.W., **Social Policy**, 2023" | The site says "Master of Social Work, with a focus on social policy." Please confirm that "Social Policy" is a concentration or track. |
| 5 | Bio does not mention the bachelor's degree | Bachelor of Social Work, Northwest A&F University, 2021 | Included on About. |

## 2. Inconsistencies inside the CV

- **"Teacher agency" vs. "educator agency".** The CV's manuscript in progress says "...centering **teacher** agency," and the SRCD 2027 poster says "...centering **educator** agency." Only the poster appears on the site, as written. Is the difference intentional?
- **Bold formatting.** In two "Manuscripts in Progress" entries your name isn't bolded. This no longer matters for the site, since manuscripts in progress aren't shown, but you may want to fix it in the CV.
- **Missing format and location.** The NASW Missouri Chapter presentation (March 2025) has no format (poster or oral) and no city in the CV. Add them in `_data/presentations.yml` if you have them.

## 3. Placeholders: information not in the materials

| Item | Where to add it |
|---|---|
| Google Scholar, ORCID, ResearchGate, LinkedIn, university profile URLs | `_data/profile.yml` → `profiles:` (hidden until filled) |
| DOIs for the two in-press articles (*Families in Society*; *Early Childhood Education Journal*) | `doi:` fields in `_data/publications.yml` |
| Public link to the SC Department of Social Services report, if one exists | `url:` field in `_data/publications.yml` |
| Teaching statement or teaching interests (optional) | marked comment in `teaching.html` |
| Advisor or mentor, dissertation topic (optional, not in materials) | `about.html` / `research.html` |

## 4. Editorial decisions

- **Pronouns.** "She/her" follows the wording of your short bio. It is stored in `_data/profile.yml` but not currently displayed.
- **Private information.** Your **cell phone number** appears nowhere on the site. The CV included no home address. The site shows only your university email and the College of Social Work's mailing address (1512 Pendleton St.), as listed on your CV. Delete `office_address` in `_data/profile.yml` if you'd prefer not to show it.
- **No separate Professional Experience section, as you asked.** Research assistantships appear on the Research page as research projects. The two social work internships (2019 and 2022) are not shown.
- **Per your requests:** no downloadable CV, no headshot, and manuscripts in progress are not shown (they were also removed from the data files, since a public repository would expose them). The home page features the published article and both in-press articles.
- **Combined sections.** Publications and presentations share a page. Honors, service, memberships and skills sit on About.
- **"Recent & upcoming" items** on the home page were written from CV entries. Their wording is timeless, so they won't read as out of date, but please refresh the list now and then.
- **Short bio on About.** Your bio is reproduced almost verbatim as a copy-ready "Short bio" box, changing only "positive parenting program" to "programs". Please confirm or revert this change.
