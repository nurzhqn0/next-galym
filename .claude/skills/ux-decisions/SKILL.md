---
name: ux-decisions
description: Check how easily people choose and act on a screen, using Hick, Choice Overload, Fitts, Jakob, Mental Model, Tesler, Occam, Pareto and Postel. Use when designing or reviewing navigation, menus, filters, search, buttons, touch targets, forms or defaults, or when someone says a screen has too many options, is hard to tap, or behaves in an unexpected way.
---

# UX decisions

Answer each check with pass, fail, or not assessable. A fail needs evidence: a file and line, a measurement, or a screenshot. To check a whole page or the whole site, use the `ux-audit` skill.

## Checks

| ID | Law | Pass when |
|---|---|---|
| D1 | [Hick](https://lawsofux.com/hicks-law/) | Each decision point offers only options that serve the current task, and one option is visibly primary when the choice is unfamiliar. |
| D2 | Hick | A long list that people scan for a name has an obvious order. |
| D3 | [Choice Overload](https://lawsofux.com/choice-overload/) | Search and filters for a collection are reachable before the user scrolls through the collection, and the default order is a useful one. |
| D4 | Choice Overload | Items that people compare show the same facts in the same positions. |
| D5 | [Fitts](https://lawsofux.com/fittss-law/) | Touch targets are at least 7 mm near the centre of the screen and 12 mm in the corners ([Hoober](https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php)). The project floor of 44 px in DESIGN.md also applies. |
| D6 | Fitts | Log out, delete and clear all sit apart from frequent actions. |
| D7 | Fitts | The whole visible control is clickable, and the next action is close to where the user just acted. |
| D8 | [Jakob](https://lawsofux.com/jakobs-law/) | The logo, search, menu, account and log out are where comparable sites put them. Links and Back do what the browser normally does. |
| D9 | [Mental Model](https://lawsofux.com/mental-model/) | Browser Back closes a full-screen menu or dialog and keeps the user on the page ([NN/g](https://www.nngroup.com/articles/mental-models/)). |
| D10 | Mental Model | Labels use the audience's words, and one search box does not look like it searches more than it does. |
| D11 | [Tesler](https://lawsofux.com/teslers-law/) | The system fills in what it already knows, and asks for nothing twice. |
| D12 | [Occam](https://lawsofux.com/occams-razor/) | No two controls on a screen do the same job, and every element has a purpose you can name. |
| D13 | [Pareto](https://lawsofux.com/pareto-principle/) | The most used task is the most prominent one. Without usage data, take the main task from PRODUCT.md or answer "not assessable". |
| D14 | [Postel](https://lawsofux.com/postels-law/) | Inputs accept reasonable variants of case, spacing and format. Unknown values in a URL still give a usable page. |
| D15 | Postel | The layout survives long titles, missing data, all three languages and a 320 px viewport. |

## Do not misuse these laws

- Hick describes choice time, not reading time. It is no reason on its own to cut options. Group them first.
- Choice overload mostly affects people without a preference or experience, and studies disagree about its size.
- Screen edges help a mouse pointer. On touch screens, edge targets are slower and less accurate.
- Hiding complexity moves it. If a cut makes the user do the work, it fails D11.
- Pareto's 80/20 is a rule of thumb, not a measurement.

## Icon-only controls

NN/g advises a visible text label on nearly every icon, the menu icon included. The burger is common enough on phones that Jakob supports it. If a burger has no visible label, give it an accessible name and a full-size target, and keep the page's main task reachable without opening it.
