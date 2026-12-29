---
name: ux-grouping
description: Check whether layout shows what belongs together, using Proximity, Common Region, Similarity, Uniform Connectedness, Prägnanz and the Aesthetic-Usability Effect. Use when reviewing spacing, cards, borders, lists, forms, icons, visual hierarchy or a layout that stacks on phones, or when someone says a page looks messy or it is unclear what goes with what.
---

# UX visual grouping

Answer each check with pass, fail, or not assessable. A fail needs evidence: a file and line, a measurement, or a screenshot. To check a whole page or the whole site, use the `ux-audit` skill.

## Checks

| ID | Law | Pass when |
|---|---|---|
| G1 | [Proximity](https://lawsofux.com/law-of-proximity/) | Each label, hint and error is closer to its own control than to any other control. |
| G2 | Proximity | An item's title, details and actions are closer to each other than to the next item. |
| G3 | Proximity | A heading is closer to its own content than to the section above it. |
| G4 | Proximity | G1 to G3 still pass at 320 px, after the columns stack. |
| G5 | [Common Region](https://lawsofux.com/law-of-common-region/) | Each border or tinted box changes how the content groups. If you can remove it and lose nothing, it fails. |
| G6 | Common Region | No full-width band makes the page look finished while content continues below it. |
| G7 | [Similarity](https://lawsofux.com/law-of-similarity/) | Clickable things look clickable, and nothing else shares that look. |
| G8 | Similarity | Controls with different jobs differ in shape or treatment. Controls with the same job match. |
| G9 | [Uniform Connectedness](https://lawsofux.com/law-of-uniform-connectedness/) | Compound controls read as one unit, and a selected tab or filter is visibly tied to what it changes. |
| G10 | [Prägnanz](https://lawsofux.com/law-of-pr%C3%A4gnanz/) | Icons are recognisable from their outline at the size they are drawn, and an open overlay is clearly in front of the page. |
| G11 | [Aesthetic-Usability](https://lawsofux.com/aesthetic-usability-effect/) | No function was hidden or weakened to make the screen look cleaner. |

## When the cues disagree

Connection and enclosure usually beat proximity, and proximity usually beats similarity. The order is a heuristic, not a law. Use one cue by default. Add a second only where the grouping is still unclear.

## Do not misuse these laws

- The sources give no spacing ratios or sizes. Never attribute a number to them.
- Use whitespace before boxes. Boxes added to be safe make a screen busy.
- Report "a box around things" under Common Region only, so that one problem is not counted twice.
- Prägnanz is about seeing form. It does not justify removing a feature or a label.
- A good-looking screen hides problems. Judge it by whether the task can be completed.
