import { describe, expect, it } from "vitest";
import { facetCounts, type Filter, filterQuery, isFiltering, matches, parseFilter, searchText } from "@/lib/applications-filter";
import type { Group } from "@/lib/groups";

const none: Filter = { country: undefined, group: undefined, q: "" };
const item = (category: Group, countries: string[], title: string, names: string[] = [], value = "PhD") => ({
  category,
  countries,
  text: searchText({ title, fields: [{ label: "Level", value }] }, names),
});

const items = [
  item("internships", ["CH"], "Summer lab", ["Internships", "Switzerland"]),
  item("internships", ["JP", "CH"], "Robotics", ["Стажировки", "Япония", "Швейцария"]),
  item("grants", ["JP"], "Ёлка research", ["Grants", "Japan"], "Zürich stipend"),
  item("grants", [], "Open call", ["Grants"]),
];
const titles = (f: Partial<Filter>) => items.flatMap((x, i) => (matches(x, { ...none, ...f }) ? [i] : []));

describe("url", () => {
  it("reads country, group and q", () => {
    expect(parseFilter({ country: "ch", group: "Grants", q: "lab work " })).toEqual({ country: "CH", group: "grants", q: "lab work " });
    expect(parseFilter({ country: "NONE" }).country).toBe("none");
    expect(parseFilter({ country: ["JP", "CH"], q: ["a", "b"] })).toEqual({ ...none, country: "JP", q: "a" });
  });

  it("ignores invalid values", () => {
    expect(parseFilter({ country: "XX", group: "olympiads" })).toEqual(none);
    expect(parseFilter({ group: "стажировки" })).toEqual(none);
    expect(parseFilter({})).toEqual(none);
  });

  it("writes only what is set", () => {
    expect(filterQuery(none)).toBe("");
    expect(filterQuery({ ...none, country: "CH" })).toBe("?country=CH");
    expect(filterQuery({ country: "none", group: "grants", q: "a b" })).toBe("?country=none&group=grants&q=a+b");
  });

  it("gives back exactly what was typed, so the field never loses characters", () => {
    for (const q of [" ", "lab ", " lab", "two  words", "a&b=c#d+e%", "стажировка ғылым"]) {
      const f: Filter = { ...none, q };
      expect(parseFilter(Object.fromEntries(new URLSearchParams(filterQuery(f))))).toEqual(f);
    }
  });

  it("counts a filter as active only when it can hide something", () => {
    expect(isFiltering(none)).toBe(false);
    expect(isFiltering({ ...none, q: "  " })).toBe(false);
    expect(isFiltering({ ...none, q: "a" })).toBe(true);
    expect(isFiltering({ ...none, group: "other" })).toBe(true);
    expect(isFiltering({ ...none, country: "none" })).toBe(true);
  });
});

describe("matching", () => {
  it("needs every word, anywhere in the title, group, countries or public fields", () => {
    expect(titles({ q: "summer switzerland phd" })).toEqual([0]);
    expect(titles({ q: "summer japan" })).toEqual([]);
    expect(titles({ q: "стажир япон" })).toEqual([1]);
    expect(titles({ q: "level" })).toEqual([0, 1, 2, 3]);
    expect(titles({ q: "   " })).toEqual([0, 1, 2, 3]);
  });

  it("ignores case, diacritics and ё/е, but keeps й apart from и", () => {
    expect(titles({ q: "ZURICH" })).toEqual([2]);
    expect(titles({ q: "елка" })).toEqual([2]);
    expect(titles({ q: "ЁЛКА" })).toEqual([2]);
    expect(matches(item("other", [], "Алтай"), { ...none, q: "алтаи" })).toBe(false);
    expect(matches(item("other", [], "Алтай"), { ...none, q: "алтай" })).toBe(true);
  });

  it("combines country, group and search", () => {
    expect(titles({ country: "CH" })).toEqual([0, 1]);
    expect(titles({ country: "none" })).toEqual([3]);
    expect(titles({ group: "grants" })).toEqual([2, 3]);
    expect(titles({ country: "JP", group: "grants" })).toEqual([2]);
    expect(titles({ country: "JP", group: "grants", q: "open" })).toEqual([]);
  });
});

describe("facets", () => {
  it("counts countries under the current group and search, ignoring the country", () => {
    const { countries } = facetCounts(items, { ...none, country: "CH", group: "grants" });
    expect(Object.fromEntries(countries)).toEqual({ JP: 1, none: 1 });
  });

  it("counts groups under the current country and search, ignoring the group", () => {
    const { groups } = facetCounts(items, { ...none, country: "JP", group: "grants" });
    expect(Object.fromEntries(groups)).toEqual({ internships: 1, grants: 1 });
    expect(Object.fromEntries(facetCounts(items, { ...none, q: "open" }).groups)).toEqual({ grants: 1 });
  });
});
