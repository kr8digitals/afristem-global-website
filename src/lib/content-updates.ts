/** Reconcile the previous shipped campaign with the current publication.
 * Applied to database reads too: deployments must not depend on resetting live data.
 * Unrelated admin content and all submissions remain untouched.
 */
import { seedContent } from "@/lib/seed";
import type { SiteContent } from "@/lib/types";

export const RESULTS_SLUG = "2026-stem-kids-championship-results";
const OLD_POST = "stem-kids-championship-2026-registration-open";

export function applyContentUpdates(content: SiteContent): SiteContent {
  const defaults = seedContent();
  const result = defaults.news.find((p) => p.slug === RESULTS_SLUG)!;
  const final = defaults.events.find((e) => e.slug === "2026-skc-continental-final-2027")!;
  return {
    ...content,
    announcement: /registration is open|early.bird|2,?000/i.test(content.announcement.message)
      ? defaults.announcement : content.announcement,
    hero: /Nov 14, 2026/.test(content.hero.badgeText)
      ? { ...content.hero, badgeText: defaults.hero.badgeText, badgeHref: defaults.hero.badgeHref }
      : content.hero,
    site: {
      ...content.site,
      registrationCloses: content.site.registrationCloses === "2026-11-14" ? "" : content.site.registrationCloses,
      registrationNote: content.site.registrationNote === "Registration takes about 3 minutes. You'll get an automatic confirmation by email, and our team will contact you with next steps."
        ? defaults.site.registrationNote : content.site.registrationNote,
    },
    news: [
      ...(content.news.some((p) => p.slug === RESULTS_SLUG) ? [] : [result]),
      ...content.news.filter((p) => p.slug !== OLD_POST),
    ],
    events: content.events.some((e) => e.slug === final.slug) ? content.events : [final, ...content.events],
    programmes: content.programmes.map((p) => {
      const current = defaults.programmes.find((d) => d.slug === p.slug);
      if (!current) return p;
      if (p.slug === "stem-kids-championship" && /November 14, 2026|2,?000/.test(JSON.stringify(p))) {
        return { ...p, description: current.description, highlights: current.highlights,
          format: current.format, status: "closed", fee: "", requiresPayment: false, paymentInstructions: "" };
      }
      if (p.slug === "african-organic-chemistry-tournament" && /Nov 14 - 21, 2026/.test(p.highlights)) {
        return { ...p, highlights: current.highlights, status: "closed" };
      }
      return p;
    }),
  };
}
