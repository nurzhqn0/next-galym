export const groups = ["internships", "practice", "scholarships", "grants", "other"] as const;
export type Group = (typeof groups)[number];

// Every spelling an admin or an old row may carry, the printed names included.
const ALIASES: Record<Group, string[]> = {
  internships: ["internships", "internship", "interns", "intern", "стажировки", "стажировка", "тағылымдамалар", "тағылымдама"],
  practice: ["practice", "practices", "практика", "практики", "іс-тәжірибе", "тәжірибе", "өндірістік практика"],
  scholarships: ["scholarships", "scholarship", "стипендии", "стипендия", "стипендиялар", "шәкіртақылар", "шәкіртақы"],
  grants: ["grants", "grant", "гранты", "грант", "гранттар"],
  other: ["other", "others", "другое", "прочее", "басқа", "басқалар"],
};
const byAlias = new Map(groups.flatMap((g) => ALIASES[g].map((alias) => [alias, g] as const)));

/** The group a free-text category names, or undefined when it names none. */
export const knownGroup = (text: string | null | undefined) =>
  byAlias.get((text ?? "").trim().replace(/\s+/g, " ").toLowerCase());

export const toGroup = (text: string | null | undefined): Group => knownGroup(text) ?? "other";
