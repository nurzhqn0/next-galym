---
name: ux-audit
description: Audit a page, a flow or the whole site against the 30 Laws of UX and fix the clear failures. Runs the ux-decisions, ux-memory, ux-grouping and ux-motivation checks and writes one ranked report. Use when someone asks for a UX audit, a UX law check, or a review of how usable a page or the project is.
---

# UX audit

Do not judge from code alone. Open the running app.

## 1. Set the scope

1. Read `PRODUCT.md` for the main task and the audience, and `DESIGN.md` for the visual rules.
2. List the routes in scope from `app/[lang]`. If no page is named, take all of them.
3. For each route, write down the task that a user comes to do.

## 2. Collect evidence

1. Open each route at 390 px and 1280 px. Check one dense page at 320 px as well.
2. Open each route in the longest language, which is usually Russian or Kazakh.
3. Do the task. Include one failure: an empty list, a wrong password, or an unknown address.
4. Measure what a check asks for, such as target size, overflow or time to feedback.
5. Use a scratch database for any step that writes. Check which database the server uses before you sign in or submit.

## 3. Run the checks

Read each skill file and answer every check ID for every page.

- [ux-decisions](../ux-decisions/SKILL.md): choosing and acting, D1 to D15
- [ux-memory](../ux-memory/SKILL.md): noticing and remembering, M1 to M15
- [ux-grouping](../ux-grouping/SKILL.md): what belongs together, G1 to G11
- [ux-motivation](../ux-motivation/SKILL.md): speed, progress and endings, F1 to F14

## 4. Rank and merge

| Severity | Meaning |
|---|---|
| High | Blocks the task, loses the user's work, or shows something false. |
| Medium | Slows the task or causes mistakes that the user can recover from. |
| Low | A visible flaw that does not affect the task. |

Report one problem once, under the law that explains it best. When two laws disagree, prefer the option that helps the main task in `PRODUCT.md`, and name the tradeoff. A law never overrides WCAG AA or a decision that the user has made.

## 5. Fix or ask

Fix a failure without asking only when it is small, has one obvious answer, and follows `DESIGN.md`. List every other failure for the user: changes to layout, content, brand, data or permissions. Check each fix in the browser at the size where it failed.

## 6. Report

Write the report to `docs/ux/<yyyy-mm-dd>-audit.md`:

1. The scope, the build and the pages that you could not check.
2. The findings, highest severity first, in a table with these columns: ID, page and width, evidence, severity, and status (fixed, needs a decision, or left).
3. The questions for the user, each with a recommendation.

Leave out praise and passing checks. State how many checks were not assessable.

## Sources

[references/sources.md](references/sources.md) lists what these skills are based on and what could not be read. The skills use their own wording. The original text by Jon Yablonski is licensed CC BY-NC-ND 4.0, so link to it and do not paste it.
