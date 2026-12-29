import { normalizeCountry } from "./countries";
import { groups, type Group } from "./groups";

/** What the applications page is filtered by. The URL query holds the same three values. */
export type Filter = { country: string | undefined; group: Group | undefined; q: string };

export type Searchable = { countries: string[]; category: Group; text: string };

type Params = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export function parseFilter(params: Params): Filter {
  const group = first(params.group)?.toLowerCase();
  return {
    country: normalizeCountry(params.country),
    group: groups.find((g) => g === group),
    // Verbatim: the search field is written back from the URL, so trimming here would eat typed spaces.
    q: first(params.q) ?? "",
  };
}

export function filterQuery({ country, group, q }: Filter) {
  const params = new URLSearchParams();
  if (country) params.set("country", country);
  if (group) params.set("group", group);
  if (q) params.set("q", q);
  return params.size ? `?${params}` : "";
}

export const isFiltering = ({ country, group, q }: Filter) => Boolean(country || group || q.trim());

/** Lower case without diacritics, so ё reads as е. й is its own letter and stays. */
const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/(?<!и)\u0306|(?!\u0306)\p{M}/gu, "").normalize("NFC");

/** Everything a search looks through: title, the group and country names as printed, public fields. */
export const searchText = (listing: { title: string; fields: { label: string; value: string }[] }, names: string[]) =>
  fold([listing.title, ...names, ...listing.fields.flatMap((f) => [f.label, f.value])].join("\n"));

const inCountry = (item: Searchable, country: string | undefined) =>
  !country || (country === "none" ? item.countries.length === 0 : item.countries.includes(country));
const inGroup = (item: Searchable, group: Group | undefined) => !group || item.category === group;
const hasWords = (item: Searchable, q: string) =>
  fold(q)
    .split(/\s+/)
    .every((word) => item.text.includes(word));

export const matches = (item: Searchable, { country, group, q }: Filter) =>
  inCountry(item, country) && inGroup(item, group) && hasWords(item, q);

/** Chip counts: each row of chips counts under the other filters, never under its own. */
export function facetCounts(items: Searchable[], { country, group, q }: Filter) {
  const byCountry = new Map<string, number>();
  const byGroup = new Map<Group, number>();
  for (const item of items) {
    if (!hasWords(item, q)) continue;
    if (inGroup(item, group))
      for (const code of item.countries.length ? item.countries : ["none"]) byCountry.set(code, (byCountry.get(code) ?? 0) + 1);
    if (inCountry(item, country)) byGroup.set(item.category, (byGroup.get(item.category) ?? 0) + 1);
  }
  return { countries: byCountry, groups: byGroup };
}
