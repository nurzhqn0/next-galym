"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Dict } from "@/app/[lang]/dictionaries/en";
import type { Locale } from "@/lib/locale";
import { facetCounts, type Filter, filterQuery, isFiltering, matches, parseFilter, searchText } from "@/lib/applications-filter";
import { countryName } from "@/lib/countries";
import { groups } from "@/lib/groups";
import { useApplicationsFilter } from "@/lib/stores/applications-filter";
import { AnswerRow, type Listing } from "./answer-row";

type Props = {
  listings: (Listing & { countries: string[] })[];
  counts: { code: string; count: number }[];
  none: number;
  initial: Filter;
  lang: Locale;
  t: Dict;
  labels: Record<string, string>;
  map: React.ReactNode;
};

const modified = (e: React.MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

const fromQuery = (params: URLSearchParams) => parseFilter(Object.fromEntries(params));

/** Search, chips, map and list of the applications page. Filtering happens on the client and only updates the URL. */
export function ApplicationsBrowser({ listings, counts, none, initial, lang, t, labels, map }: Props) {
  const stored = useApplicationsFilter((s) => s.filter);
  const setFilter = useApplicationsFilter((s) => s.setFilter);
  // Until mounted, show the server's selection so the first paint matches the server HTML.
  const [ready, setReady] = useState(false);
  const filter = ready ? stored : initial;
  const { country, group, q } = filter;

  const params = useSearchParams();

  useEffect(() => {
    // `params` only says that the URL changed. Read the address bar itself: while typing, `params` can trail
    // behind it, and writing an older query back would drop keystrokes.
    setFilter(fromQuery(new URLSearchParams(location.search)));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- switch from the server selection to the store
    setReady(true);
  }, [params, setFilter]);

  // Links to this same page from elsewhere (header, footer) are served from Next's cache and never update
  // useSearchParams, so handle them here, before next/link does.
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || root.current?.contains(a)) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash) return;
      e.preventDefault();
      setFilter(fromQuery(url.searchParams));
      const next = url.pathname + url.search;
      if (next !== location.pathname + location.search) history.pushState(null, "", next);
    };
    document.addEventListener("click", onDocClick, true);
    return () => document.removeEventListener("click", onDocClick, true);
  }, [setFilter]);

  const id = useId();
  const base = `/${lang}/applications`;
  const href = (patch: Partial<Filter>) => base + filterQuery({ ...filter, ...patch });
  // A choice is a history entry; typing only rewrites the current one.
  const change = (patch: Partial<Filter>, write: "pushState" | "replaceState" = "pushState") => {
    setFilter({ ...filter, ...patch });
    history[write](null, "", href(patch));
  };
  /** A chip that is already on switches off; an "All" chip only ever switches off. */
  const toggle = <K extends "country" | "group">(key: K, value: Filter[K]) => {
    const next = value === filter[key] ? undefined : value;
    if (next !== filter[key]) change({ [key]: next });
  };
  const clear = () => change({ country: undefined, group: undefined, q: "" });

  const items = useMemo(
    () =>
      listings.map((l) => ({
        ...l,
        text: searchText(l, [t.groups[l.category], ...l.countries.map((c) => labels[c] ?? c)]),
      })),
    [listings, labels, t],
  );
  const shown = items.filter((l) => matches(l, filter));
  const facets = facetCounts(items, filter);
  const filtering = isFiltering(filter);
  const emptyText = !filtering
    ? t.open.empty
    : country && country !== "none" && !group && !q.trim()
      ? t.open.emptyCountry
      : t.open.noMatch;

  // The choices come from every live listing, so none moves while filtering. A selected one with no listing
  // (an old shared link) is added, so the controls never disagree with the URL.
  const countryCodes = [...counts.map((c) => c.code), ...(none > 0 ? ["none"] : [])];
  if (country && !countryCodes.includes(country)) countryCodes.push(country);
  const groupCodes = groups.filter((g) => g === group || listings.some((l) => l.category === g));
  const countryLabel = (code: string) => (code === "none" ? t.open.online : (labels[code] ?? countryName(code, lang)));

  const chip = <K extends "country" | "group">(key: K, value: Filter[K], label: string, count?: number) => (
    <li key={value ?? "all"}>
      <a
        href={href({ [key]: value })}
        aria-current={filter[key] === value ? "page" : undefined}
        className="field label"
        onClick={(e) => {
          if (modified(e)) return;
          e.preventDefault();
          toggle(key, value);
        }}
      >
        {label}
        {count !== undefined && <span className="ml-1.5 tabular-nums">{count}</span>}
      </a>
    </li>
  );
  const clearButton = (className: string) => (
    <button type="button" className={`field label ${className}`} onClick={clear}>
      {t.open.clear}
    </button>
  );

  return (
    <div ref={root}>
      {country && /^[A-Z]{2}$/.test(country) && (
        <style>{`[data-map] a[data-code="${country}"] :is(path,circle){fill:var(--color-ink-deep)}[data-map] a[data-code="${country}"]{transform:scale(1.1)}`}</style>
      )}
      <div
        onClickCapture={(e) => {
          const a = (e.target as Element).closest<HTMLElement>("a[data-code]");
          if (!a || modified(e)) return;
          e.preventDefault();
          toggle("country", a.dataset.code);
        }}
      >
        {map}
      </div>
      <div className="mb-4 max-w-[34rem]">
        <label htmlFor={`${id}q`} className="label text-lg">
          {t.open.search}
        </label>
        <input
          id={`${id}q`}
          type="search"
          autoComplete="off"
          className="input mt-1.5"
          value={q}
          onChange={(e) => change({ q: e.target.value }, "replaceState")}
        />
      </div>
      <nav aria-label={t.open.groupLabel} className="mb-4">
        <ul className="flex flex-wrap gap-2">
          {chip("group", undefined, t.open.allGroups)}
          {groupCodes.map((g) => chip("group", g, t.groups[g], facets.groups.get(g) ?? 0))}
        </ul>
      </nav>
      <nav aria-label={t.open.mapLabel} className="mb-6 hidden sm:block">
        <ul className="flex flex-wrap gap-2">
          {chip("country", undefined, t.open.allCountries)}
          {countryCodes.map((code) => chip("country", code, countryLabel(code), facets.countries.get(code) ?? 0))}
        </ul>
      </nav>
      <div className="mb-4 sm:hidden">
        <label htmlFor={`${id}country`} className="label text-lg">
          {t.open.countryLabel}
        </label>
        <select
          id={`${id}country`}
          className="input mt-1.5"
          value={country ?? ""}
          onChange={(e) => change({ country: e.target.value || undefined })}
        >
          <option value="">{t.open.allCountries}</option>
          {countryCodes.map((code) => (
            <option key={code} value={code}>
              {`${countryLabel(code)} (${facets.countries.get(code) ?? 0})`}
            </option>
          ))}
        </select>
      </div>
      <div className={shown.length ? "mb-3 flex min-h-11 flex-wrap items-center justify-between gap-3" : ""}>
        <p aria-live="polite" className={shown.length ? "label text-lg" : "sr-only"}>
          {shown.length ? `${t.open.count}: ${shown.length}` : emptyText}
        </p>
        {filtering && shown.length > 0 && clearButton("")}
      </div>
      {shown.length ? (
        <ol className="border-b-[1.5px] border-ink">
          {shown.map((l, i) => (
            <AnswerRow key={l.id} n={i + 1} listing={l} t={t} lang={lang} i={Math.min(i, 5)} wide />
          ))}
        </ol>
      ) : (
        <div className="rounded-2xl border-[1.5px] border-ink bg-stock-lit p-6">
          <p className="text-xl font-bold">{emptyText}</p>
          {filtering ? clearButton("field-solid mt-4") : <p className="mt-1">{t.open.emptyHint}</p>}
        </div>
      )}
    </div>
  );
}
