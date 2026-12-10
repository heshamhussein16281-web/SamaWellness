/**
 * Formats a post's "last updated" date for display near the byline.
 * EN uses en-GB (e.g. "7 Dec 2026"); AR uses ar-EG, which renders
 * Arabic-Indic numerals (e.g. "٧ ديسمبر ٢٠٢٦").
 */
export function formatLastUpdated(dateStr: string, lang: "en" | "ar"): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  const formatted =
    lang === "ar"
      ? new Intl.DateTimeFormat("ar-EG", {
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        }).format(date)
      : new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        }).format(date);

  return lang === "ar" ? `آخر تحديث: ${formatted}` : `Last updated: ${formatted}`;
}
