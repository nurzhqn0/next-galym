import { Suspense } from "react";
import { ApplicationsBrowser } from "@/components/applications-browser";
import { ApplicationsMap } from "@/components/applications-map";
import { PageShell } from "@/components/page-shell";
import { parseFilter } from "@/lib/applications-filter";
import { countryName } from "@/lib/countries";
import { openApplications, openCountryCounts } from "@/lib/data";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata() {
  return { title: (await getDictionary()).nav.applications };
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

async function Listings({ searchParams }: { searchParams: SearchParams }) {
  const lang = await getLocale();
  const t = await getDictionary();
  const filter = parseFilter(await searchParams);
  const [listings, { countries, none }] = await Promise.all([openApplications(100), openCountryCounts()]);
  const labels = Object.fromEntries(countries.map(({ code }) => [code, countryName(code, lang)]));
  return (
    <ApplicationsBrowser
      listings={listings}
      counts={countries}
      none={none}
      initial={filter}
      lang={lang}
      t={t}
      labels={labels}
      map={<ApplicationsMap counts={countries} lang={lang} labels={labels} />}
    />
  );
}

export default async function ApplicationsPage({ searchParams }: { searchParams: SearchParams }) {
  const t = await getDictionary();
  return (
    <PageShell title={t.open.title} intro={t.hero.sub}>
      <Suspense fallback={<div className="min-h-[50vh]" />}>
        <Listings searchParams={searchParams} />
      </Suspense>
    </PageShell>
  );
}
