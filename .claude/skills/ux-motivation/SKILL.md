---
name: ux-motivation
description: Check speed, feedback, progress and endings, using the Doherty Threshold, Flow, Goal-Gradient, Zeigarnik, Peak-End, Parkinson and the Paradox of the Active User. Use when reviewing loading, errors, empty states, confirmations, multi-step tasks, onboarding, forms or help text, or when someone says a page feels slow, ends abruptly or leaves people unsure whether it worked.
---

# UX motivation and flow

Answer each check with pass, fail, or not assessable. A fail needs evidence: a file and line, a measurement, or a screenshot. To check a whole page or the whole site, use the `ux-audit` skill.

## Checks

| ID | Law | Pass when |
|---|---|---|
| F1 | [Doherty](https://lawsofux.com/doherty-threshold/) | Every tap shows feedback within 400 ms. |
| F2 | Doherty | A longer wait shows a loading state at the control that started it. |
| F3 | [Flow](https://lawsofux.com/flow/) | The next step is obvious at every point of the main task. |
| F4 | Flow | Nothing interrupts the task: no unrequested popup, and no layout shift. |
| F5 | Flow | Coming back from an item restores the scroll position and the filters. |
| F6 | [Goal-Gradient](https://lawsofux.com/goal-gradient-effect/) | A task with several steps shows the current step and what is left, and the display is true. |
| F7 | Goal-Gradient | A finished task offers a sensible next action. |
| F8 | [Zeigarnik](https://lawsofux.com/zeigarnik-effect/) | Unfinished work is marked as unfinished and can be resumed. |
| F9 | Zeigarnik | It is visible that more content exists, through a count, a control or a partly shown item. |
| F10 | [Peak-End](https://lawsofux.com/peak-end-rule/) | Each main flow ends with a clear confirmation. |
| F11 | Peak-End | Errors, empty states and the 404 page say what happened and offer a way forward. A failed request never looks like a success. |
| F12 | [Parkinson](https://lawsofux.com/parkinsons-law/) | Forms ask only for what is needed and support browser autofill. |
| F13 | [Active User](https://lawsofux.com/paradox-of-the-active-user/) | A first-time visitor can start the main task without instructions. |
| F14 | Active User | Help sits next to the control it explains, and does not depend on hover. |

## Do not misuse these laws

- The 400 ms figure comes from work on computer terminals. Treat it as a budget for feedback, not for every server response.
- Measure speed on a production build. A development server compiles pages on demand.
- Goal-gradient evidence comes from reward cards, not from forms. Never show progress that is not real.
- Zeigarnik is about memory. It does not justify withholding information to pull people on.
- Parkinson does not justify countdowns or false urgency. Report those as failures.
- A cheerful ending does not excuse a painful flow. Fix the flow first.
