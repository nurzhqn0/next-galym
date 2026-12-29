import { describe, expect, it } from "vitest";
import en from "@/app/[lang]/dictionaries/en";
import kk from "@/app/[lang]/dictionaries/kk";
import ru from "@/app/[lang]/dictionaries/ru";
import { groups, knownGroup, toGroup } from "@/lib/groups";

describe("groups", () => {
  it("is the fixed list, in chip order", () => {
    expect(groups).toEqual(["internships", "practice", "scholarships", "grants", "other"]);
  });

  it.each([
    ["intern", "internships"],
    ["internship", "internships"],
    ["  Internships ", "internships"],
    ["стажировка", "internships"],
    ["СТАЖИРОВКИ", "internships"],
    ["тағылымдама", "internships"],
    ["практика", "practice"],
    ["Practice", "practice"],
    ["өндірістік   практика", "practice"],
    ["стипендия", "scholarships"],
    ["шәкіртақы", "scholarships"],
    ["Scholarship", "scholarships"],
    ["Гранты", "grants"],
    ["grant", "grants"],
    ["Other", "other"],
  ])("reads %j as %s", (text, group) => {
    expect(knownGroup(text)).toBe(group);
    expect(toGroup(text)).toBe(group);
  });

  it("files empty and unknown text under other, and says which it did not know", () => {
    for (const text of [null, undefined, "", "   ", "Olympiad", "constructor"]) {
      expect(toGroup(text)).toBe("other");
      expect(knownGroup(text)).toBeUndefined();
    }
  });

  it("reads back every name the site prints, in all three languages", () => {
    for (const dict of [en, ru, kk]) for (const g of groups) expect(knownGroup(dict.groups[g])).toBe(g);
  });
});
