import Link from "next/link";
import { geoCentroid, geoEqualEarth, geoPath } from "d3-geo";
import { feature, merge, mesh } from "topojson-client";
import { presimplify, simplify } from "topojson-simplify";
import type { GeometryCollection, MultiPolygon, Objects, Polygon, Topology } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import { ALPHA2_TO_NUMERIC } from "@/lib/countries";

const NUMERIC_TO_ALPHA2 = Object.fromEntries(Object.entries(ALPHA2_TO_NUMERIC).map(([a, n]) => [n, a]));

// Countries missing from countries-110m: [lon, lat].
const MARKERS: Record<string, [number, number]> = { SG: [103.82, 1.35] };

// Drop detail finer than about 3px: the paths are sent three times (HTML and two flight copies).
const topology = simplify(presimplify(world as unknown as Topology<Objects<Record<string, never>>>), 0.3);
const countries = topology.objects.countries as GeometryCollection;
const land = countries.geometries.filter((g) => g.id !== "010") as (Polygon | MultiPolygon)[];
const projection = geoEqualEarth().fitSize([960, 500], feature(topology, { type: "GeometryCollection", geometries: land }));
const path = geoPath(projection).digits(0);

// Computed once per process. Countries under ~4 px² would be invisible as paths, so they get a marker.
const bordersD = path(mesh(topology, countries, (a, b) => a !== b && a.id !== "010" && b.id !== "010")) ?? "";
const features = new Map(
  land.flatMap((g) => {
    const code = NUMERIC_TO_ALPHA2[String(g.id)];
    if (!code) return [];
    const f = feature(topology, g);
    const c = projection(geoCentroid(f));
    return [[code, { g, d: path(f) ?? "", tiny: path.area(f) < 4, c }] as const];
  }),
);
const restCache = new Map<string, string>();

export function ApplicationsMap({
  counts,
  lang,
  labels,
}: {
  counts: { code: string; count: number }[];
  lang: string;
  labels: Record<string, string>;
}) {
  const countOf = new Map(counts.map((c) => [c.code, c.count]));
  const linked = [...features].filter(([code]) => countOf.has(code));
  const key = linked.map(([code]) => code).sort().join();
  let restD = restCache.get(key);
  if (restD === undefined) {
    const skip = new Set(linked.map(([, f]) => f.g));
    restD = path(merge(topology, land.filter((g) => !skip.has(g)))) ?? "";
    restCache.set(key, restD);
  }
  const stroke = { stroke: "var(--color-stock)", strokeWidth: 0.5, vectorEffect: "non-scaling-stroke" } as const;
  const markers = [
    ...linked.flatMap(([code, f]) => (f.tiny && f.c ? [{ code, x: Math.round(f.c[0]), y: Math.round(f.c[1]) }] : [])),
    ...Object.entries(MARKERS).flatMap(([code, lonLat]) => {
      const p = projection(lonLat);
      return p && countOf.has(code) ? [{ code, x: Math.round(p[0]), y: Math.round(p[1]) }] : [];
    }),
  ];
  const pts = new Map<string, [number, number]>();
  for (const [code, f] of linked) if (f.c) pts.set(code, f.c);
  for (const m of markers) pts.set(m.code, [m.x, m.y]);
  const round1 = (v: number) => Math.round(v * 10) / 10;
  const href = (code: string) => `/${lang}/applications?country=${code}`;
  const item = (code: string, shape: (fill: string) => React.ReactNode) => {
    const o = pts.get(code);
    const fill = `fill-ink group-hover:fill-ink-deep group-focus-visible:fill-ink-deep motion-safe:transition-[fill] duration-150`;
    return (
      <Link key={code} href={href(code)} data-code={code} prefetch={false} scroll={false} tabIndex={-1} className="group outline-none! motion-safe:transition-transform duration-150" style={{ transformOrigin: o && `${round1(o[0])}px ${round1(o[1])}px` }}>
        <title>{`${labels[code] ?? code} — ${countOf.get(code)}`}</title>
        {shape(fill)}
      </Link>
    );
  };
  return (
    <svg data-map viewBox="0 0 960 500" className="mb-6 hidden h-auto w-full sm:block" aria-hidden="true">
      <path d={restD} fill="var(--color-stock-deep)" />
      <path d={bordersD} fill="none" {...stroke} />
      {linked.flatMap(([code, f]) => (f.tiny ? [] : [item(code, (fill) => <path d={f.d} className={fill} {...stroke} />)]))}
      {markers.map(({ code, x, y }) =>
        item(code, (fill) => (
          <g transform={`translate(${x} ${y})`}>
            <circle r={6} className={fill} {...stroke} />
          </g>
        )),
      )}
    </svg>
  );
}
