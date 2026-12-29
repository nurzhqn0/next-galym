import { describe, expect, it } from "vitest";
import { formatDate } from "@/lib/site";

describe("formatDate", () => {
  it("prints Kazakh dates without the browser's locale data, the same as full ICU does", () => {
    const icu = new Intl.DateTimeFormat("kk", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    for (let month = 0; month < 12; month++) {
      const date = new Date(Date.UTC(2027, month, 9));
      expect(formatDate(date, "kk")).toBe(icu.format(date).replace(/\s/g, " "));
    }
  });
});
