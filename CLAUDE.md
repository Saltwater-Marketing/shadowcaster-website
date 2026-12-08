# ShadowCaster Charters website (keysflatsfishing.com): instructions for Claude

Before any work in this repo, load the swm-site-maintenance skill (live site) and swm-website-page-standards, and follow them.

- Job type: faithful migration from WordPress (Nov 2026), live on SWM's GitHub + Netlify. No approved Site Plan or Client Notes link on file yet: [PLACEHOLDER: Site Plan link and Client Notes link].
- Business name: **ShadowCaster Charters**, written that way in page copy, footer and structured data. "The ShadowCaster" in fishing reports means the boat and can stay.
- In business since 2004. Never write a years count ("20+ years"); write "since 2004".
- Booking: every booking button goes to the FareHarbor link in `src/_data/site.json` (`booking_url`). FareHarbor is the source of truth for prices; `src/_data/trips.json` must match it (Dec 2026: 4 hr $700, 6 hr $950, 8 hr $1,200).
- Phone (305) 587-7669. Captains: Capt. John Smouse (owner) and Capt. Travis. Capt. Justin no longer works here: never mention him; his old page forwards to /about/.
- Do not change the home page's title or meta description without Andre's approval.
- Every existing address keeps working. Anything removed or merged gets a 301 in `src/_redirects` (exact rules above the `/key-west-fishing-reports/*` splat). Check Search Console before removing or renaming a page.
- Never invent facts. Use a clear [PLACEHOLDER] and list it for the account owner. No emojis, no grey text, no exact fishing spots or GPS details.
- The client edits through Decap at /admin/. A new front-matter or `site.json` field must be added to `scripts/cms-config.src.yml`, then run `python3 scripts/build-cms-config.py` and `npm run check`, or the editor can drop it on save.
- Work on a branch and open a deploy preview; Andre reviews before anything merges to `main`.
- Log every decision and every correction the account owner gives in `docs/feedback-log.md` (date, their words, what changed, `rule gap` or `missed rule`).
