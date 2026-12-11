---
name: Statistical Algorithms for Neural Dynamics Lab
description: Lab website for a computational neuroscience group; a ruled, grain-textured field notebook in spruce green and paper with one vermilion mark.
colors:
  deep-spruce: "#1d4a40"
  signal-vermilion: "#e0512a"
  signal-vermilion-text: "#bd3f1c"
  plain-paper: "#ffffff"
  unbleached-page: "#f1efe9"
  graphite-ink: "#151917"
  soft-graphite: "#3b4340"
  pencil-grey: "#646e6a"
  ruled-line: "#d8d6cf"
  bone: "#f4f2ec"
  deep-spruce-dark: "#8fc2b3"
  signal-vermilion-dark: "#f0714d"
  signal-vermilion-text-dark: "#f0714d"
  plain-paper-dark: "#121614"
  unbleached-page-dark: "#1a1f1d"
  graphite-ink-dark: "#e8eae5"
  soft-graphite-dark: "#c3c9c4"
  pencil-grey-dark: "#8e9893"
  ruled-line-dark: "#2e3532"
  bone-dark: "#0f1311"
typography:
  display:
    fontFamily: "Newsreader, serif"
    fontSize: "4.475rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Newsreader, serif"
    fontSize: "3.357rem"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Newsreader, serif"
    fontSize: "2.518rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title-sm:
    fontFamily: "Newsreader, serif"
    fontSize: "1.889rem"
    fontWeight: 500
    lineHeight: 1.15
  heading:
    fontFamily: "Newsreader, serif"
    fontSize: "1.417rem"
    fontWeight: 500
    lineHeight: 1.25
  lede:
    fontFamily: "Newsreader, serif"
    fontSize: "1.417rem"
    fontWeight: 400
    lineHeight: 1.45
  item-title:
    fontFamily: "Newsreader, serif"
    fontSize: "1.227rem"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-secondary:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.797rem"
    fontWeight: 400
    letterSpacing: "0.04em"
  tag:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.69rem"
    fontWeight: 400
    letterSpacing: "0.06em"
rounded:
  none: "0px"
spacing:
  col-gap: "clamp(16px, 2.2vw, 32px)"
  gutter: "clamp(20px, 4vw, 48px)"
  section-tight: "clamp(36px, 4vw, 56px)"
  section: "clamp(56px, 7vw, 96px)"
  section-loose: "clamp(72px, 10vw, 140px)"
  wrap: "1240px"
  measure: "64ch"
components:
  link:
    textColor: "{colors.deep-spruce}"
  cta-more:
    textColor: "{colors.graphite-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 0 1px"
  nav-link:
    textColor: "{colors.soft-graphite}"
    typography: "{typography.body-secondary}"
    padding: "4px 0"
  nav-link-active:
    textColor: "{colors.graphite-ink}"
  nav-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "5px 10px"
  filter-button:
    backgroundColor: "transparent"
    textColor: "{colors.pencil-grey}"
    typography: "{typography.body-secondary}"
    padding: "4px 0"
  filter-button-on:
    textColor: "{colors.graphite-ink}"
  band:
    backgroundColor: "{colors.unbleached-page}"
    padding: "{spacing.section}"
  footer:
    backgroundColor: "{colors.deep-spruce}"
    textColor: "{colors.bone}"
    typography: "{typography.body-secondary}"
    padding: "56px 0 64px"
  code-block:
    backgroundColor: "{colors.plain-paper}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.none}"
    padding: "14px 18px"
  photo:
    backgroundColor: "{colors.unbleached-page}"
    textColor: "{colors.deep-spruce}"
    rounded: "{rounded.none}"
    width: "92px"
---

# Design System: Statistical Algorithms for Neural Dynamics Lab

## Overview

**Creative North Star: "The Field Notebook"**

The site is kept like a researcher's ruled notebook: ink on paper, hairline rules between entries, a faint grain in the paper, tick marks along a time axis, and labels written in a small mono hand. It reads as exact, calm and academic. Confidence comes from precision and order, never from decoration. Pages are long and unhurried, divided by rules and tonal bands rather than boxes, and every element looks like it was entered by hand for a reason.

Density is moderate and editorial: a 12-column grid, generous section spacing, body text held to a readable measure, and secondary information (roles, years, DOIs, metadata) pushed into small mono labels so the serif headings and plain sans text can carry the content. Colour is almost absent: green-black ink on white and unbleached paper, one deep spruce green for the footer and links, and a single vermilion mark wherever the eye should land.

Motion is close to nil. The only animation is on the home page, once per load: the headline rises in, then the state-sequence figure plays and settles. Everything else is still.

**Key Characteristics:**
- Ruled, not boxed: hairline rules and tonal bands separate content; there are no cards.
- Square corners everywhere; no shadows, no gradients.
- Film grain on coloured and grey surfaces, like paper stock.
- Three-voice type: Newsreader serif for headings, Schibsted Grotesk for text, IBM Plex Mono for labels, years and DOIs.
- One vermilion accent, used for marks rather than surfaces.
- Full light and dark themes from the same tokens.

## Colors

A near-monochrome paper-and-ink palette with one dominant green and one sharp vermilion accent.

### Primary
- **Deep Spruce** (#1d4a40; dark theme #8fc2b3): the dominant colour. Links, the initials in photo placeholders, the footer surface, and any rare full-colour band (`band-dark`). In dark mode it lightens so links stay readable, while the footer and `band-dark` surfaces keep the original deep green.

### Secondary
- **Signal Vermilion** (#e0512a; dark theme #f0714d): the one thing to notice. The active nav underline, the CTA underline, link underlines on hover, focus outlines and the third state in the home-page figure. It marks; it never fills an area.
- **Signal Vermilion, text** (#bd3f1c; dark theme same as Signal Vermilion): the deeper version used when vermilion is small text, such as preprint tags (`--accent-text`). It holds at least 4.5:1 on both Plain Paper and Unbleached Page.

### Neutral
- **Plain Paper** (#ffffff; dark #121614): page background and code-block background.
- **Unbleached Page** (#f1efe9; dark #1a1f1d): the grey band behind alternating sections, and the photo placeholder ground.
- **Graphite Ink** (#151917; dark #e8eae5): headings, strong text, the heavy rule that opens each list, the header's bottom rule.
- **Soft Graphite** (#3b4340; dark #c3c9c4): ledes, author lists, secondary paragraphs, nav links at rest.
- **Pencil Grey** (#646e6a; dark #8e9893): labels, years, roles, metadata, inactive filters, placeholder text.
- **Ruled Line** (#d8d6cf; dark #2e3532): hairline dividers between rows and entries.
- **Bone** (#f4f2ec; dark #0f1311): text on Deep Spruce surfaces.

### Named Rules
**The One Mark Rule.** Signal Vermilion appears as a line, an underline, a tick, a tag or one data state, never as a background or a block of text. If you can see more than a handful of vermilion marks on one screen, there are too many.

**The Ink-and-Paper Rule.** Everything that isn't spruce or vermilion is a neutral from the list above. No new hues. The home figure's grey states (`--state-2`, `--state-4`, `--state-5`) are tints of Graphite Ink, not new colours.

## Typography

**Display Font:** Newsreader (with serif fallback), optical sizing on
**Body Font:** Schibsted Grotesk (with sans-serif fallback)
**Label/Mono Font:** IBM Plex Mono (with monospace fallback)

**Character:** A literary serif for what the group says, a plain grotesk for how it explains it, and a typewriter mono for the notebook's marginalia: dates, roles, row numbers, figure numbers, DOIs.

All sizes come from one scale: ratio 1.333 (perfect fourth) on a 17px base, with half-steps (ratio 1.1547) used for secondary text only. Use the `--step-*` variables; don't add sizes. Below 760px the upper steps shrink (home display to 3rem, headline to 2.45rem, title to 1.95rem).

### Hierarchy
- **Display** (Newsreader 500, 4.475rem / ~72px, line-height 1, -0.025em): the home-page headline only, max 12ch.
- **Headline** (Newsreader 500, 3.357rem / ~54px, line-height 1.04, -0.02em): page `h1`, max 16ch.
- **Title** (Newsreader 500, 2.518rem / ~40px, line-height 1.1): section `h2`.
- **Title small** (Newsreader 500, 1.889rem / ~30px, line-height 1.15): group heads, numbered-row headings, the lead person's name, smaller section `h2`s.
- **Heading** (Newsreader 500, 1.417rem / ~23px, line-height 1.25): `h3`.
- **Lede** (Newsreader 400, 1.417rem, line-height 1.45, Soft Graphite, max 34ch): the opening paragraph under a page head.
- **Item title** (Newsreader 500, 1.227rem / ~20px, line-height 1.3): paper titles, person names, brand name.
- **Body** (Schibsted Grotesk 400, 1.0625rem / 17px, line-height 1.6, max 64ch): running text.
- **Body secondary** (Schibsted Grotesk 400, 0.92rem / ~15px): author lists, nav, captions, key-value values, footer.
- **Label** (IBM Plex Mono 400–500, 0.797rem / ~13px, 0.04em, uppercase for section labels and `dt`s, sentence case for roles and years): metadata and marginalia.
- **Tag** (IBM Plex Mono, 0.69rem / 11px, 0.06em, uppercase): preprint and status tags only.

### Named Rules
**The Three Hands Rule.** Serif speaks, sans explains, mono annotates. Never set running text in mono or a label in serif.

**The Italic Emphasis Rule.** Emphasis inside a heading is Newsreader italic at weight 400 (`h1 em`), not bold and not colour.

## Layout

A 1240px max-width wrap with a fluid gutter (20–48px) holds a 12-column grid with a fluid column gap (16–32px). Named spans set the recurring compositions: a 7-column main column with a 4-column side column (`col-main` / `col-side`); a 4-column left label column with a 7-column right content column offset by one (`col-left` / `col-right`); a 9-column head; full width. Page heads put the `h1` in seven columns and the lede bottom-aligned in the last five.

Sections stack vertically with three rhythms: tight (36–56px), standard (56–96px) and loose (72–140px) vertical padding. Consecutive plain sections are divided by a Ruled Line; alternating sections sit on an Unbleached Page band instead.

Lists are the main content form: numbered rows (three columns: mono number, serif heading, text), publication entries (mono year in a 5rem column, then title, authors, journal, links), person entries (92px square photo beside name and mono role, laid out in auto-filling 330px columns), and key-value lists (mono 7.5rem term column).

Responsive: at 900px the nav collapses behind a Menu toggle; at 860px every grid child goes full width and the home hero reorders to headline, figure, lede, facts; at 760px numbered rows and the lead-person block stack to one column; at 560px publication entries stack.

### Named Rules
**The Measure Rule.** Paragraphs never run wider than 64ch, ledes never wider than 34–36ch.

## Elevation & Depth

Completely flat. There are no shadows and no gradients anywhere. Depth comes from tone and texture instead: Unbleached Page bands carry a very faint film grain (7% opacity noise), and Deep Spruce surfaces (footer, `band-dark`) carry a stronger grain blended with soft-light. A heavier Graphite Ink rule marks the top of every list; lighter Ruled Lines divide entries within it.

### Named Rules
**The Paper Stock Rule.** Surfaces differ by paper, not by height. To separate something, change the band or add a rule; never lift it with a shadow.

## Shapes

Square corners throughout (0px radius): photos, buttons, code blocks, the nav toggle, focus outlines. Borders are 1px hairlines; the only 2px lines are underlines that carry state (active nav, active filter, CTA). Photos are clipped to a square (92px) for members and a 4:5 rectangle for the group leader (192px) and profile portraits (up to 260px), with the crop held high (50% 22%) to keep faces in frame.

The recurring signature shape is the time axis: a rule with evenly spaced tick marks every 56px (`.axis`), taken from the axis under the home figure and usable as a section divider.

## Components

### Links
Notebook ink, underlined lightly.
- **Default:** Deep Spruce text, 1px underline at 40% of the text colour, offset 3px.
- **Hover:** the underline turns Signal Vermilion and thickens to 2px.
- **On Deep Spruce surfaces:** Bone text.

### Calls to action ("more" links)
There are no filled buttons. A call to action is a text link in Graphite Ink, weight 500, with a 2px Signal Vermilion underline and a trailing arrow (→). On hover the underline turns Graphite Ink. Back links on profile pages use a leading arrow (←) instead.

### Navigation
- **Desktop:** brand (Newsreader 600 name plus mono sub-line "CRM Barcelona / CFIN Aarhus") on the left, links on the right, the whole header closed by a 1px Graphite Ink rule.
- **Links:** Soft Graphite, body-secondary size, 2px transparent bottom border. Hover: Graphite Ink with a Ruled Line underline. Active: Graphite Ink with a Signal Vermilion underline.
- **Mobile (≤900px):** a square, 1px-outlined mono "Menu" toggle; links drop into a full-width ruled list, and the active link gets a 3px Signal Vermilion inset bar on its left edge.

### Filters (publications)
Unstyled text buttons in a wrapping row. Off: Pencil Grey. Hover: Graphite Ink. On: Graphite Ink with a 2px Signal Vermilion underline. Same grammar as the nav.

### Lists: rows, publications, people, key-values
- **Numbered rows:** heavy top rule, then entries divided by Ruled Lines, 28px vertical padding; mono uppercase number, small-title serif heading, body text.
- **Publication entry:** mono year, serif item-title, authors in secondary text with group members in bold Graphite Ink, journal in italic Pencil Grey, mono links. A compact variant (3.2rem year column, 14px padding, body-size title) is used for "Recent papers".
- **Person entry:** square photo, serif name linking to the profile, mono role, then Google Scholar and Profile links.
- **Key-value list:** heavy top rule, mono uppercase terms in a 7.5rem column, secondary-text values.

### Photo placeholder
A square of Unbleached Page with faint grain showing the person's initials in Newsreader, Deep Spruce. A loaded photo covers it completely. When no photo is available the initials stay; that is a finished state, not a broken one.

### Code block
Mono at secondary size, line-height 1.7, on Plain Paper with a 1px Graphite Ink border, square corners, 14px × 18px padding, horizontally scrollable, held to the 64ch measure. Comments in Pencil Grey.

### Footer
A Deep Spruce band with grain, Bone text: group name in Newsreader, both postal addresses in columns, and a vertical link list. It is the one large area of colour on every page and stays deep green in dark mode.

### State-sequence figure (signature)
The home-page figure: five labelled state rows over a ticked time axis, filled with blocks in graded tints of Graphite Ink and one state in Signal Vermilion, with a vermilion cursor that sweeps once. With JavaScript, `script.js` replaces it with a canvas that sweeps simulated MEG/EEG or fMRI traces, colours them by state, then collapses them into rows. Colours come from `--anim-ink` and `--state-1` to `--state-5`. The figure honours reduced motion (static picture), pauses on click, draws nothing while off screen, and has a visible vermilion focus outline.

## Do's and Don'ts

### Do:
- **Do** separate content with 1px rules and Unbleached Page bands, opening each list with a Graphite Ink rule.
- **Do** keep every corner square (0px).
- **Do** take every font size from the `--step-*` scale and keep paragraphs within 64ch.
- **Do** put dates, roles, row numbers, DOIs and section labels in IBM Plex Mono at label size.
- **Do** use Signal Vermilion only for underlines, ticks, focus outlines, tags and one data state.
- **Do** define any new colour in both the light and dark `:root` blocks.
- **Do** honour `prefers-reduced-motion`; the home figure is the only thing that moves.
- **Do** build new patterns so they can be duplicated by copying one HTML block, like `li.person` and `li.pub`.

### Don't:
- **Don't** use shadows, gradients or rounded corners.
- **Don't** wrap content in cards or boxes; use rows and rules.
- **Don't** add filled buttons; calls to action are underlined "more" links with an arrow.
- **Don't** add new hues or use vermilion as a surface or for paragraphs. When vermilion is text (tags), use `--accent-text`, never `--accent`.
- **Don't** add animation outside the home-page figure and headline.
- **Don't** set running text in mono or labels in serif.
