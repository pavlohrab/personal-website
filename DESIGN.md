---
name: pavlohrab.com, two-ink
description: A research site printed in two spot inks, blue and orange, on graph paper.
colors:
  paper: "#f1f1ec"
  paper-2: "#e8e8e1"
  blue: "#1f4fa3"
  orange: "#f06a2c"
  ink: "#1d2a35"
  mute: "#56616b"
  rule: "#cfd0c6"
  dark-paper: "#12171f"
  dark-paper-2: "#1a212b"
  dark-blue: "#6f9df2"
  dark-orange: "#ff7b3f"
  dark-ink: "#e7e6df"
  dark-mute: "#a2acb6"
  dark-rule: "#2c3541"
typography:
  name:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 11vw, 9.4rem)"
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: "-0.035em"
  page-title:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5.4vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  section:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  year:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  prose-h2:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.1
  section-sm:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.05
  role:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  item-title:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.25
  item-title-sm:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  legend:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "0.97rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.3
  caption:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  code:
    fontFamily: "ui-monospace, Menlo, monospace"
    fontSize: "0.9em"
rounded:
  none: "0"
  round: "50%"
spacing:
  tick: "8px"
  grid: "40px"
  gap-sm: "12px"
  gap-md: "24px"
  gap-lg: "40px"
  section: "80px"
  wrap: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "13px 20px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    padding: "13px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
  tag:
    textColor: "{colors.blue}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "20px 22px"
  card-hover:
    backgroundColor: "{colors.paper-2}"
---

# Design

> Direction written before the build, from the approved mocks in `.impeccable/mocks/`
> (`riso-home.html`, `riso-project.html`, `riso-elements.html`; add `#dark` for the dark theme).
> The Impeccable documenter refreshes this file from the shipped site when the build is finished.

## Overview

The site is printed in two spot inks, deep blue and orange, on light graph paper. It is a researcher's
site, so it borrows from what a microbiologist reads every day: figure panels with letters and legends,
graph paper, rulers, and the registration marks of a print shop. Every project explains itself with a
two-ink scheme where the overlap of the inks carries meaning. The tone is calm and plain. Nothing on
the page should read as marketing.

Who it is for: hiring managers and collaborators who open the site from a CV link and want to see, in a
few minutes, what Pavlo did and how he built it.

## Colors

Two inks, one paper, one text color. That is the whole palette.

- **Blue** (`blue`) is the main ink: the name, headings, links, buttons, primary shapes in schemes.
- **Orange** (`orange`) is the second ink: overprints, underlines under links, the focus ring, the
  second layer of every scheme. It is never used for body text.
- **Overprint**: where blue and orange overlap they blend (`multiply` in light, `screen` in dark) and
  make a third tone. Use overlap only where it means something, like "genes present" ∩ "expressed".
- **Ink** (`ink`) is body text. **Mute** (`mute`) is secondary text, dates and legends.
- **Paper** is the ground, with a faint blue graph grid (40px major at 5.5%, 8px minor at 2.8%) and fine
  grain. **Paper-2** is the hover and inset surface.
- **Dark theme** swaps to the `dark-*` values on `.theme-dark`. The inks get lighter, the paper becomes
  a deep slate night, and overlaps glow light.

All text meets WCAG AA in both themes. Orange text is not used on paper; orange sits under or behind
blue or ink.

## Typography

Atkinson Hyperlegible for everything, self-hosted. It was drawn for legibility, which is the reason it
was chosen over a display face.

- The **name** is the one huge element: two lines, blue, tight tracking, with an orange disc overprinted
  on the "b".
- **Page titles** and **section headings** are bold blue. No kicker or eyebrow labels above headings.
- **Body** is 18px with 1.6 line height, at most 68 characters a line in prose.
- **Legends** follow figures, in the journal style: "**Fig. 1a.** Nutrients encoded in the metagenome...".
- **Monospace** only for code and repository names.

## Layout

- One centered column of 1200px with 32px side padding. Prose columns narrow to 68ch.
- Sections are separated by a **ruler**: a 2px blue rule with ticks every 8px and longer ticks every
  40px. Sections get 80px of space above and below.
- Homepage order: hero (name, role, intro, actions, portrait) → Research (three schemes, panel letters
  a to c) → Tools and Side projects side by side → Publications and News side by side → footer.
- Project page: back link, title, summary, status and meta, link buttons, Figure 1 with legend between
  rulers, then the prose (The problem, What I did, What we found, Status).
- Below 900px everything stacks to one column; the nav collapses to a menu button; the portrait shrinks
  to 260px and centers.
- Registration marks sit fixed in the four viewport corners, small and quiet.

## Elevation & Depth

Flat. There are no shadows. Depth comes from overprint (one ink over another) and from the offset
orange plate behind the portrait, which reads as a second ink printed slightly off register.

## Shapes

- Square corners for buttons, cards, tags, inputs and frames. Frames are 2px blue lines.
- Circles carry the second ink: the disc on the name, the portrait plate, status dots, scheme shapes.
- Schemes are flat SVG shapes in the two inks, with thin ink-colored labels in Atkinson at 12.5px.

## Components

- **Buttons**: filled blue (primary) or blue outline (secondary), bold label, square. Hover fills
  the outline or darkens the fill to ink. Focus is a 3px orange ring with 3px offset.
- **Links**: blue bold with a 2px orange underline offset by 4 to 5px.
- **Nav**: name on the left (home), links Research, Tools, Publications, Talks, News, Beyond, Contact;
  on the right a search icon button (opens search, also Ctrl/Cmd K), the theme button, and a filled
  CV button. Current page: blue with orange underline.
- **Status marks**: filled blue dot = published or released, open circle = publication in preparation,
  orange dot = ongoing; label in bold 14px.
- **Tags** (tool stack, signals): small blue outline labels.
- **Talk types**: badges in the two inks only, told apart by solid, outline, dashed or dotted borders.
- **Project card**: scheme on top with its panel letter, title, legend, status mark. No frame.
- **Tool card**: blue frame, screenshot on top with a blue rule under it, title, one line, tags.
- **Side project card**: blue frame, small two-ink emblem, title, one line.
- **Publication**: numbered reference, orange number, Pavlo's name in bold, title as the link.
- **News row**: date in mute, title in bold; a news post uses the page title style and figure legends.
- **Timeline** (Talks and CV): a vertical ruler, the same blue rule with 8px and 40px ticks as the
  section dividers, runs down the left of the list. Each entry hangs on a 16px node: an open blue
  circle by default, filled blue for the current CV position. On Talks, each year starts with the big
  blue year number and an orange disc overprinted on the ruler, and a short tick links each node to
  its date.
- **CV entry**: title and date on one line, organisation in blue, bullets, "Related" links.
- **Search palette**: blue frame, input row with Search and Ask tabs, results with section and summary,
  keyboard hints at the foot.
- **Forms**: blue 2px frame, orange focus ring.
- **Footer**: ruler, copyright, colophon "Printed on screen in two inks, blue and orange. Set in
  Atkinson Hyperlegible.", social links in blue.
- **Portrait**: natural-color circle crop, an orange disc offset 18px right and 14px down behind it,
  and a thin blue ring slightly off center. Never duotoned.

## Do's and Don'ts

- Do use the overlap of the inks to say something; don't scatter overlaps as decoration.
- Do give every project a scheme of its method; don't draw results the paper doesn't show.
- Do keep the grid and grain faint; don't let the ground compete with text.
- Do use legends under figures; don't put labels above headings.
- Don't add a third ink, gradients, shadows, glass, or rounded cards.
- Don't use monospace as decoration.
- Don't treat the photo with the inks; it stays in natural color.
