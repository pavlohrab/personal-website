---
name: pavlohrab.com, two-ink
description: A research site printed in two spot inks, blue and orange, on graph paper.
colors:
  paper: "#f1f1ec"
  paper-2: "#e8e8e1"
  blue: "#1f4fa3"
  orange: "#f06a2c"
  orange-text: "#b9481a"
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
  section-sm:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  prose-h2:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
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
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.3
  code:
    fontFamily: "ui-monospace, Menlo, Consolas, monospace"
    fontSize: "0.9em"
rounded:
  none: "0"
  round: "50%"
spacing:
  tick: "8px"
  gap-sm: "12px"
  gap-md: "24px"
  grid: "40px"
  section-top: "64px"
  section: "80px"
  gutter: "32px"
  gutter-sm: "20px"
  wrap: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "13px 20px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    padding: "13px 20px"
  button-outline-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
  button-small:
    padding: "9px 14px"
    typography: "{typography.legend}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    size: "40px"
  icon-button-hover:
    backgroundColor: "{colors.paper-2}"
  tag:
    textColor: "{colors.blue}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  talk-badge:
    textColor: "{colors.blue}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: "3px 10px"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "20px 22px"
  card-hover:
    backgroundColor: "{colors.paper-2}"
  timeline-node:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.round}"
    size: "16px"
  timeline-node-current:
    backgroundColor: "{colors.blue}"
    rounded: "{rounded.round}"
    size: "16px"
---

# Design System: pavlohrab.com, two-ink

## Overview

**Creative North Star: "Two Inks on Graph Paper"**

The site is printed in two spot inks, deep blue and orange, on light graph paper. It borrows from what a microbiologist reads every day: figure panels with letters and legends, graph paper, rulers, and the registration marks of a print shop. Every research project explains itself with a two-ink scheme, and where the inks overlap the overlap carries meaning.

The tone is calm and plain, with nothing that reads as marketing. Density is moderate: one 1200px column, generous section spacing, and lists ruled with thin hairlines rather than boxed into cards. The dark theme is the same print at night, with lighter inks on a deep slate paper and overlaps that glow instead of darken.

**Key Characteristics:**
- Two inks and one text color, with overprint (multiply in light, screen in dark) as the only third tone.
- Graph-paper ground with a faint grain, fixed registration marks in the viewport corners.
- A tick ruler as the section divider, and journal-style figure legends under every figure.
- Atkinson Hyperlegible for everything, bold for display.
- Flat and square: no shadows, no rounded boxes. Circles belong to the second ink.

## Colors

Two inks, one paper, one text color. Every other value is a role of these.

### Primary
- **Federal Blue** (`blue`): the main ink. The name, page titles and section headings, links, buttons, frames, rulers, timeline lines and nodes, and the primary shapes in every scheme.

### Secondary
- **Fluoro Orange** (`orange`): the second ink. Link underlines, the disc on the name, the plate behind the portrait, the ongoing status dot, the year disc on Talks, the selection highlight, and the second layer of every scheme. It sits under or behind blue and ink. It is not a text color on paper.
- **Burnt Orange** (`orange-text`): the orange for small text and outlines that must meet contrast on paper. Publication ordinals, the "Ongoing" status label, and the focus ring in the light theme. In the dark theme it equals `dark-orange`.

### Neutral
- **Slate Ink** (`ink`): body text, item titles, and the hover fill of the primary button. The selection text color is this slate in both themes.
- **Mute** (`mute`): dates, legends, meta lines, secondary descriptions, the open "in preparation" status ring.
- **Hairline** (`rule`): 1px dividers between list rows (publications, news, tools, contact, timeline entries) and the edge under a sticky year.
- **Paper** (`paper`): the ground, under a 40px graph grid (blue at 5.5%), an 8px minor grid (2.8%) and a fine grain. Also the text color on filled blue.
- **Paper 2** (`paper-2`): hover fill for cards and icon buttons, the inset behind tool screenshots.
- **Dark theme** (`dark-*`): set on `.theme-dark`. Inks lighten, paper becomes a deep slate night, the grid rises to 7% and 3.5%, and blending switches to `screen`. Text on filled blue becomes `dark-paper`.

### Named Rules
**The Two Inks Rule.** Blue and orange are the only hues. A third color appears only where the two inks overprint, and only where the overlap means something, like "genes present" and "expressed".

**The Orange Underneath Rule.** Bright orange is never small text on paper. Small orange text uses `orange-text`; on an orange fill, text is slate `#1d2a35` in both themes.

## Typography

**Display Font:** Atkinson Hyperlegible (with system-ui), self-hosted
**Body Font:** Atkinson Hyperlegible (with system-ui)
**Label/Mono Font:** ui-monospace, Menlo, Consolas, for code and repository names only

**Character:** One family at two weights. It was drawn for legibility, which is why it carries the display sizes too instead of a separate display face.

### Hierarchy
- **Name** (700, `name`, 0.86): the one huge element, on the home page only. Two lines in blue, tight tracking, an orange disc overprinted under the "b".
- **Page title** (700, `page-title`, 1): one per page, blue, balanced wrap.
- **Section** (700, `section`, 1.05): home section headings, blue, dropping to `section-sm` below 900px. Inner pages use `section-sm` at every width.
- **Year** (700, `year`, 1): the Talks year marker, blue, tabular figures. Drops to `section-sm` on small screens.
- **Prose heading** (700, `prose-h2`, 1.1): subheadings inside project and news articles.
- **Role** (700, `role`): the role line under the name.
- **Item title** (700, `item-title` and `item-title-sm`): project, side project and search result titles at the larger size; talk, CV entry and project-index card titles at the smaller.
- **Body** (400, `body`, 1.6): 18px. Article prose holds to 42.5rem, about 68 characters.
- **Legend** (400, `legend`, 1.45): figure legends, card descriptions, dates, meta lines. A legend opens with its figure number in bold ink: "**Fig. 1a.**", "**Figure 1.**", or "**Figure.**" for images in Markdown.
- **Label** (400, `label`): tags, colophon, authors, read-more cues. The status mark sets it bold.
- **Caption** (`caption`): talk-type badges (bold) and keyboard hints in the search palette.

### Named Rules
**The Legend Below Rule.** Text that names a figure sits under it, journal style. Nothing sits above a heading: no kickers, no eyebrows.

**The Tabular Dates Rule.** Dates, years and numbers use tabular figures.

## Layout

All pages share one centered wrap: 1200px of content with 32px side padding, 20px below 900px. The nav, the footer and every page body line up on the same edges. Article prose narrows to 42.5rem and centers under its figure; reference and row lists hold to 52rem; the contact list to 40rem.

Sections are divided by the **ruler**: a 2px blue rule with 14px ticks every 40px and 7px ticks every 8px, drawn on the section's top edge. Home sections take 64px above and 80px below; inner-page section headings take 40px of padding under the ruler.

Paired content sits side by side on wide screens (Tools beside Side projects at 1.2fr to 1fr with a 56px gap; Publications beside News) and research schemes run three across with 40px gaps. Below 900px everything stacks to one column, section headings shrink to `section-sm`, and the portrait shrinks to 260px and centers. The nav collapses to a menu button below 992px. Label/value rows (contact, news) stack below 640px.

Lists are ruled, not boxed: each row has a 1px `rule` line on top and the last row closes with one below. Rows take 14 to 18px of vertical padding.

Registration marks (22px crosshair with an orange ring, 55% opacity) sit fixed 14px in from the four viewport corners and are hidden below 640px.

### Named Rules
**The One Wrap Rule.** The page does not change width as you navigate. Every page uses the same 1200px wrap and gutters.

## Elevation & Depth

Flat. There are no shadows anywhere; the shadow tokens are set to `none`. Depth comes from overprint, one ink printed over another with `multiply` (light) or `screen` (dark), and from the orange plate offset 18px right and 14px down behind the portrait, which reads as a second ink printed slightly off register. Hover is a change of fill to `paper-2`, not a lift.

### Named Rules
**The Off-Register Rule.** The only displacement in the system is the deliberate misregistration of the second ink: the portrait plate, the blue ring drawn 6px up and left of center, the year disc on the ruler.

## Shapes

Square corners for every box: buttons, cards, tags, badges, inputs, the search palette, the mobile menu panel, image frames. Frames are 2px blue lines; tags and key hints use 1.5px. Circles are reserved for the second ink and for points on a line: the name disc, the portrait and its plate, status dots (12px), timeline nodes (16px), the year disc (26px), and the shapes inside schemes. Schemes are flat SVG shapes in the two inks with 2.2px round-capped strokes and thin slate labels at 12.5px.

## Components

### Buttons
- **Shape:** square (0), 2px blue border, bold 1rem label.
- **Primary:** filled blue, paper text, 13px by 20px. One per view: Download CV, Get in touch, the CV button in the nav.
- **Outline:** transparent with blue text and border, for every other action.
- **Hover:** primary fills with slate ink; outline fills with blue. Color transitions run 0.15s. No lift.
- **Focus:** a 3px `orange-text` ring with 3px offset (`dark-orange` in the dark theme), shared by every focusable element.
- **Small:** 9px by 14px at legend size, for buttons inside cards and talk rows.
- **Icon button:** 40px square, 2px blue frame, blue SVG icon; hover fills `paper-2`. Used for search, theme and menu.

### Links
- **In prose and lists:** blue, bold, with a 2px orange underline offset 4 to 5px, always on.
- **Elsewhere:** blue with no underline at rest; a 2px orange underline sweeps in from the left on hover (0.3s, easeOutQuint) and clones across wrapped lines.

### Tags and badges
- **Tag:** blue text, 1.5px blue outline, 2px by 8px, label size. Used for tool stacks and signals.
- **Talk-type badge:** the two inks only, told apart by fill and border style. Invited is filled blue; poster is filled orange with slate text; workshop is an orange outline; course is dashed blue; hackathon is dashed orange; writing is dotted blue; volunteering is dotted orange.

### Status mark
A 12px dot and a bold label. Filled blue for complete or released, an open mute ring for publication in preparation, an orange dot with an `orange-text` label for ongoing.

### Cards
- **Project card:** a figure panel with no frame. The scheme on top with its panel letter, then the title, the legend ("**Fig. 1a.** ..."), and the status mark at the foot. Hover turns the title blue with the orange underline. Inside a link the scheme is `aria-hidden`; the card text names it.
- **Framed card:** 2px blue frame on paper, 18 to 22px padding, hover fill `paper-2`. Side project cards put a 64px two-ink emblem beside the title; tool cards put a screenshot on top, bled to the frame with a 2px blue rule under it. Contributions take a `rule` frame instead of blue.

### Lists
- **References:** numbered with a bold orange ordinal at item-title size in a 48px column, author list, title as the bold link, journal in italic mute.
- **Date rows:** a 150px date column in mute legend size and a bold title. Used for news and the home news list.
- **Contact list:** a ruled label/value list, 10rem bold label and a linked value with the always-on orange underline.

### Figures
- **Figure 1:** on a project page the scheme becomes Figure 1 with `role="img"` and a written label, centered at up to 640px under a ruler, with its legend below at prose width.
- **Markdown figures:** an image alone in a paragraph becomes a figure with a 2px blue frame and a "**Figure.**" caption from its alt text, in legend style.
- **Blockquote:** a 2px orange frame, 14px by 18px padding.

### Timelines
- **Talks:** a vertical ruler (the section ruler turned on its side) runs down the left. Each talk hangs on a 16px open blue node joined to its date by a 12px tick. Each year opens with a sticky marker: the big blue year with a 26px orange disc overprinted on the ruler, on a paper band with a hairline below, held at the top while its talks scroll.
- **CV:** a plain 2px blue line with 16px nodes, open by default, the most recent entry of each list filled blue. CV section headings use a plain 2px blue rule on top instead of the ruler. Awards are framed entries without nodes.

### Navigation
The name on the left in bold blue (home). Links in slate at 1rem; hover and current page turn blue with a 2px orange underline offset 5px, and the current page is bold. On the right: search icon button (also Ctrl/Cmd K), theme icon button, and the filled CV button, which turns slate on the CV page. Below 992px the links open as a framed panel under the header, ruled with hairlines, at item-title size in blue.

### Search palette
A square paper panel with a 2px blue frame over a 78% paper scrim. A 2px blue rule separates the input row (with Search and Ask tabs) from the results; results are hairline-ruled rows with a sweep-underlined title, section and summary, and matches highlighted in 35% orange. Keyboard hints sit in a 2px-ruled footer as 1.5px mute-framed keys.

### Portrait
A natural-color circle crop, the orange plate offset 18px right and 14px down behind it, and a thin blue ring 14px outside, slightly off center. Never duotoned.

### Footer
A ruler, then copyright and the colophon ("Printed on screen in two inks, blue and orange. Set in Atkinson Hyperlegible.") in mute on the left, and bold blue social links on the right.

## Do's and Don'ts

### Do:
- **Do** use the overlap of the inks to say something, with `multiply` in light and `screen` in dark.
- **Do** give every research project a scheme of its method, with a panel letter on index pages and "Figure 1" on its own page.
- **Do** put legends under figures with the figure number in bold ink.
- **Do** separate sections with the ruler and rows with 1px hairlines.
- **Do** keep the grid and grain faint (5.5% and 2.8% blue in light) so the ground never competes with text.
- **Do** use `orange-text` for any small orange text or outline on paper, and slate `#1d2a35` on orange fills.
- **Do** keep every page in the one 1200px wrap.

### Don't:
- **Don't** add a third ink, gradients, shadows, glass, or rounded boxes.
- **Don't** set bright orange as small text on paper.
- **Don't** put kicker or eyebrow labels above headings.
- **Don't** use monospace as decoration.
- **Don't** treat the portrait with the inks; it stays in natural color.
- **Don't** scatter overlaps as decoration, or draw results in a scheme that the paper does not show.
