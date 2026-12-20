import assert from "node:assert/strict";
import { test } from "node:test";
import { applyContentUpdates, RESULTS_SLUG } from "../src/lib/content-updates";
import { seedContent } from "../src/lib/seed";

test("defaults publish results, final dates, and no expired price", () => {
  const c = seedContent();
  assert(c.news.some((p) => p.slug === RESULTS_SLUG));
  assert(!/₦2,?000|early.bird/i.test(JSON.stringify(c)));
  const final = c.events.find((e) => e.slug === "2026-skc-continental-final-2027")!;
  assert.equal(final.start, "2027-02-12");
  assert.equal(final.end, "2027-02-13");
  assert.equal(c.programmes.find((p) => p.slug === "stem-kids-championship")?.status, "closed");
});

test("legacy database content is updated without dropping unrelated edits", () => {
  const legacy = seedContent();
  legacy.news = [{ ...legacy.news[0], slug: "stem-kids-championship-2026-registration-open" }];
  legacy.events = [];
  legacy.site.email = "office@example.com";
  legacy.announcement.message = "Registration is open — ₦2,000 early-bird";
  legacy.hero.badgeText = "STEM Kids Championship Int'l Edition · Nov 14, 2026";
  const p = legacy.programmes.find((p) => p.slug === "stem-kids-championship")!;
  p.highlights = "Early bird: ₦2,000";
  p.fee = "₦2,000";
  p.requiresPayment = true;
  p.status = "open";
  const updated = applyContentUpdates(legacy);
  assert.equal(updated.site.email, "office@example.com");
  assert(!/₦2,?000|registration-open/.test(JSON.stringify(updated)));
  assert(updated.news.some((p) => p.slug === RESULTS_SLUG));
  assert.deepEqual(applyContentUpdates(updated), updated);
});
