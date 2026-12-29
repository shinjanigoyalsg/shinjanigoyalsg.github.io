# Shinjani Goyal Portfolio: Implementation Plan

## Purpose

Maintain a cohesive, accessible portfolio for Shinjani Goyal, focused exclusively on her healthcare technology leadership, interoperability, implementation, and cloud transformation experience. Keep the homepage, healthcare project case studies, and printable resume consistent with the source resume in `sg_resume.tex`.

## Scope Guardrails

- This site is for Shinjani Goyal only.
- Use `sg_resume.tex` as the source of truth for resume facts, dates, contact details, education, awards, technologies, and accomplishments.
- Do not import content, identity, projects, or links from Akash Jain or any other resume.
- The only project pages in scope are:
  - `projects/fhir-interoperability.html`
  - `projects/cms-compliance.html`
  - `projects/cloud-transformation.html`
  - `projects/edi-gateway.html`
- Do not add ARM AI SoC, emulation, high-speed I/O, speed bridge, or other hardware validation projects to this portfolio.
- Do not introduce accomplishments, customers, metrics, or technical details that cannot be supported by Shinjani's resume or verified source material. Review existing case-study claims for consistency before expanding them.

## Current Site Structure

- `index.html`: homepage with experience, featured healthcare projects, skills, recognition, strategic impact, and contact details.
- `resume.html`: on-screen resume with print/Save as PDF control and a return link to the homepage.
- `sg_resume.tex`: source resume document.
- `assets/styles.css`: shared visual styles, responsive project layouts, focus visibility, reduced-motion behavior, and print styles.
- `assets/script.js`: homepage mobile navigation and in-page anchor behavior.
- `projects/fhir-interoperability.html`
- `projects/cms-compliance.html`
- `projects/cloud-transformation.html`
- `projects/edi-gateway.html`
- `README.md`: local preview and deployment notes.

## Implemented

- The four healthcare project pages are complete HTML documents with shared navigation, metadata, adjacent-project links, and visible routes back to the homepage, experience section, and resume.
- The HTML resume includes Shinjani's contact details, full professional history, competencies, awards, and education from the supplied TeX resume.
- The mobile menu initializes in a collapsed state, synchronizes `aria-expanded` and its accessible label, closes on Escape and after selecting an in-page navigation link, and tolerates optional icon elements.
- Smooth anchor scrolling respects reduced-motion preferences.
- Shared styles provide responsive project metadata and navigation, visible keyboard focus, and print-friendly resume behavior.
- Homepage contact details include email, phone, and LinkedIn; the LinkedIn tab-opening link uses `rel="noopener noreferrer"`.
- README ownership and TeX source references identify Shinjani and `sg_resume.tex`.

## Next Review Steps

1. Reconcile the detailed project-page claims and quantitative results with `sg_resume.tex` or another approved Shinjani source. Keep only claims that can be verified; do not silently assume detailed case-study figures are established facts.
2. Review the homepage content against the source resume for consistent dates, role descriptions, metrics, and terminology.
3. Consider replacing the homepage Tailwind CDN dependency with a locally built stylesheet if deployment should not depend on the external CDN.
4. Complete a responsive browser check for all four healthcare project pages at 375px and 1440px, including navigation, footer, and pager fit.
5. Verify keyboard focus and reduced-motion behavior on homepage, project pages, and resume; check the resume's browser print preview.
6. Re-run local link/fragment validation, `node --check assets/script.js`, and editor diagnostics after future changes.

## Acceptance Criteria

### Content and identity

- All pages identify Shinjani Goyal and describe only her healthcare technology experience.
- The resume agrees with `sg_resume.tex` on contact details, employment history, dates, education, awards, and competencies.
- Only the four healthcare case studies listed above are linked or present in the portfolio project navigation.
- No unsupported quantitative or technical claims are introduced.

### Navigation and accessibility

- Homepage links target existing section IDs and the four healthcare project pages.
- Each project page links back to the homepage project section and has valid links to the other healthcare case studies, experience section, and resume.
- All local `href` and `src` paths resolve; local fragment links target existing IDs.
- The mobile menu opens and closes with synchronized accessible state, closes on Escape and after selecting an in-page link, and remains usable by keyboard.
- Links and buttons have visible focus indicators; reduced-motion preferences disable nonessential smooth scrolling.
- Resume navigation is available on screen and hidden from printed output; print output remains readable.

### Responsive behavior

- Check at 375px mobile width and 1440px desktop width.
- No horizontal page overflow; navigation, tags, buttons, metadata, and adjacent-project links fit without clipping.
- Project metadata stacks on narrow screens and displays in columns on wider screens.
- Homepage hero actions wrap cleanly on narrow screens.

## Validation Notes

Previously verified in the workspace:

- Local file and fragment links resolved across the homepage, resume, and four healthcare project pages.
- `node --check assets/script.js` completed without errors.
- Editor diagnostics reported no issues in the homepage, resume, shared CSS, or menu script.
- Browser checks showed no horizontal overflow for the homepage and FHIR project page at 375px and 1440px, and for the resume at 375px.
- Mobile menu open/close and Escape behavior were exercised in the browser.

The other three project pages still need explicit browser viewport checks after future layout changes. This plan intentionally contains no hardware validation projects or content from another person's resume.
