// Public facts taken from the program's Instagram profile (read 2026-11-04).
export const INSTAGRAM_URL = "https://www.instagram.com/nextgalym/";
// The seminar recordings Drive folder from the bio is an archive entry in the database (drizzle/0003_archive_photos.sql).

// Chrome ships no Kazakh date data and prints "2026 M11 10", so the month names are spelled out here.
const KK_MONTHS = ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"];

export function formatDate(value: Date | string, lang: string) {
  const date = new Date(value);
  if (lang === "kk") return `${date.getUTCFullYear()} ж. ${date.getUTCDate()} ${KK_MONTHS[date.getUTCMonth()]}`;
  return new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}
