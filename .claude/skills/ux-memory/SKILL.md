---
name: ux-memory
description: Check what a screen asks people to notice, remember and read, using Miller, Chunking, Cognitive Load, Working Memory, Selective Attention, Serial Position, Von Restorff and Cognitive Bias. Use when reviewing dense pages, lists, forms, filter state, emphasis, item order or missed messages, or when someone says a screen is confusing, cluttered or easy to get lost in.
---

# UX memory and attention

Answer each check with pass, fail, or not assessable. A fail needs evidence: a file and line, a measurement, or a screenshot. To check a whole page or the whole site, use the `ux-audit` skill.

## Checks

| ID | Law | Pass when |
|---|---|---|
| M1 | [Working Memory](https://lawsofux.com/working-memory/) | Everything a step needs is visible at that step: the query, active filters, dates and entered values. |
| M2 | Working Memory | The user can tell which page they are on, and navigation marks it. |
| M3 | Working Memory | Filters and input survive opening an item and coming back. |
| M4 | [Miller](https://lawsofux.com/millers-law/) | No step asks people to carry more than 3 to 5 unrelated items to another screen ([Cowan](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2864034/)). |
| M5 | [Chunking](https://lawsofux.com/chunking/) | Long content and long option sets are split into groups with a heading or another visible lead. |
| M6 | Chunking | Every item in a list uses the same internal order. |
| M7 | Chunking | Lines of body text stay near 50 to 75 characters on wide screens ([NN/g](https://www.nngroup.com/articles/chunking/)). |
| M8 | [Cognitive Load](https://lawsofux.com/cognitive-load/) | Every element serves the user's goal. No placeholder, decoration or repeated text competes with it. |
| M9 | Cognitive Load | The same control has the same name, look and position on every page. |
| M10 | [Selective Attention](https://lawsofux.com/selective-attention/) | A change caused by the user appears where the user is looking, or a clear cue points to it. |
| M11 | Selective Attention | Real content does not look like an advert, and nothing else moves while a result or an error appears. |
| M12 | [Serial Position](https://lawsofux.com/serial-position-effect/) | The most important actions are at the start or the end of a menu or row. |
| M13 | [Von Restorff](https://lawsofux.com/von-restorff-effect/) | Each view has one element that stands out most, and it is the main action. |
| M14 | Von Restorff | Emphasis and state do not depend on colour alone, and motion respects `prefers-reduced-motion`. |
| M15 | [Cognitive Bias](https://lawsofux.com/cognitive-bias/) | Defaults and wording serve the user. There are no decoys, false urgency or invented popularity. |

## Do not misuse these laws

- Miller does not cap a menu at seven items. Visible options are recognised, not memorised, so the limit does not apply to them.
- Serial position comes from recall of studied lists. Its effect on a visible menu is an assumption.
- A strongly emphasised element can be ignored as an advert. More emphasis is not always more attention.
- Cognitive load can fall, but not to zero. Do not remove information that the task needs.
- Hiding part of a set makes the visible part look like the whole set. If you hide options, say that there are more.
