# Content audit — December 20, 2026

## Updated

- Published Prime STEM Nigeria’s 2026 STEM Kids Championship results announcement for Nigerian candidates.
- Replaced the expired homepage registration offer and November exam hero badge with the results publication.
- Added the February 12–13, 2027 Continental Final Round to upcoming events, with the CBT and AI-proctoring details supplied by the organiser.
- Added WhatsApp-only missing-results assistance using the configured administrative contact.
- Removed the expired championship early-bird price from public content and registration quotations.
- Closed registration for the completed 2026 SKC and AOCT rounds. Final-round instructions remain pending; the final event links to the announcement, not an open registration form.
- Redirected the old registration news URL to the results announcement.
- Removed the expired global November registration deadline and unconditional email-confirmation promise.
- Retained past events in the past-events archive and accurate historical gallery/news dates.

## Database-backed deployments

`src/lib/content-updates.ts` reconciles the previous campaign on content reads, including admin reads, without resetting the database or touching submissions/payment history. Known legacy campaign records are updated; unrelated editorial changes are retained. The current canonical content is in `src/lib/seed.ts`, `src/content/`, and `docs/database/data/seed-data.json`. Older SQL installation snapshots are historical; the read-time reconciliation also handles sites installed with those snapshots.

No candidate score sheet or official CBT portal URL was supplied, so neither has been invented. The publication announces availability and directs missing-results queries to WhatsApp. Existing school/educator programme dates without contrary organiser guidance have been retained.

## Verification

- `npm run typecheck`
- `npm run lint` (no errors; three pre-existing warnings)
- `npm exec --yes --package=tsx -- tsx --test tests/content-updates.test.ts`
- `npm run build` attempted; Google Fonts downloads are blocked by sandbox outbound-network restrictions (`fonts.googleapis.com`, ECONNRESET).
