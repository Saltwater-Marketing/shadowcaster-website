# ShadowCaster Charters website: feedback and decision log

Every decision and every correction from the account owner, newest first. Format: date, the instruction (their words), what changed, and whether a rule was missing (`rule gap`) or a rule existed and was missed (`missed rule`).

## 2026-12-08: Stage 1 cleanup (branch `stage-1-cleanup`, deploy preview for Andre)

Brief from the SWM team. Ground rules given: new branch and deploy preview, no merge to main; home page title and meta description unchanged; every address keeps working; no invented facts; no emojis, grey text, exact spots or GPS; log everything here.

### Repo setup
- This file and `CLAUDE.md` did not exist. Created both. `rule gap` (site-launch requires `CLAUDE.md` in every client repo; this one was built without it).

### 1. Old addresses
- **"Check that the forwarding for the 89 old addresses is in place. If it's sitting on another branch, bring it into this one."** The forwards were on the unmerged branch `claude/nifty-thompson-impas7` (never reached `main`; the live site still returns 404 for, e.g., /captain-justin-valakis/). Merged it into this branch. `missed rule` (work was left on a branch).
- Checked every address Google showed for the site from Aug 2025 to Dec 2026 (260 from Search Console, plus the new merge forwards): all 265 now land on a live page, 0 broken. 115 of them land through a forward; the rest are live pages.
- Decision: old category pages for tarpon, permit and sharks now forward to their species pages instead of the report list.
- **"Capt. Justin no longer works for ShadowCaster. Forward his page to About and remove every other mention of him."** /captain-justin-valakis/ and /captain-justin-valakis/* forward to /about/. Removed his name from 4 fishing reports (2020-01 New Year, 2020-06 Reopening, 2022-11 Thanksgiving week, 2025-09 mid-September). Guest reviews can't be edited, so the 10 reviews that name him were removed from the home page review widget (40 shown before, 30 now: 19 Google, 11 Tripadvisor). The overall rating and review count are unchanged because they describe the whole profile.
- Domains: keysflatsfishing.com is the main address; www, http and https all land on https://keysflatsfishing.com/. keywestfishingtrips.com already forwards to the home page from the registrar, but it drops the path (keywestfishingtrips.com/anything gives a 404) and goes through http first. Nothing is needed in the repo; the fix is at the registrar (see the handoff notes).

### 2. Business details
- **"Use 'ShadowCaster Charters' the same way everywhere."** Site name, header and footer logo alt text, structured data, page titles, headings and page copy now say ShadowCaster Charters (was a mix of ShadowCaster Keys Flats Fishing, ShadowCaster Flats Fishing, Shadow Caster, Shadowcaster). Fishing reports: spelling fixed to "ShadowCaster"; "aboard The ShadowCaster" (the boat) left as written. Page addresses with "shadowcaster" in them are unchanged. The default page-title ending changed from "| Key West Flats Fishing" to "| ShadowCaster Charters" for pages without their own search title.
- **"Replace every '20+ years' or similar years count with 'since 2004'."** Done on About (copy and description), Capt. John's bio, home page About section copy, llms.txt and the footer. Not changed: the home page meta description still says "20+ years" because the brief also says not to change it (needs Andre's call). Three photos have "20+ Years Local Experience" printed on the image (group-61-3-2.webp, the site's default share image, and reports/2026-01-group-20.webp, 2026-01-group-20-3.webp); they need a new graphic.
- **"Rates: the Book Now booking links are the source of truth."** FareHarbor (both captains' listings) shows Four Hour $700, Six Hour $950, Eight Hour $1,200. The site matches everywhere (trip cards, rates tables, Trips & Rates description, schema price range $700 to $1200). No mismatches. FareHarbor adds taxes and fees at checkout ($42 on a $700 trip); the site didn't mention this, so the new cost FAQ says taxes and fees are added when you book.
- **"Add the Google Business Profile and TripAdvisor URLs (sameAs)."** Added to `site.json` and the LocalBusiness `sameAs`: Google https://maps.google.com/?cid=15130474079238402147 (confirmed: opens "ShadowCaster Flats Fishing"), Tripadvisor https://www.tripadvisor.com/Attraction_Review-g34345-d1897547-Reviews.html (built from the listing ID already in the repo's review link; Tripadvisor blocks automated checks, so confirm by opening it once). Both fields added to the client editor.

### 3. Search titles and wording
- New search titles and descriptions for About, Trips & Rates and Fishing Reports, aimed at the searches each page already appears for in Search Console (Mar to Dec 2026):

| Page | Old | New |
|---|---|---|
| About title | About ShadowCaster Charters \| Key West Fishing Guides | Key West Fishing Guides \| About ShadowCaster Charters |
| About description | Meet the captains behind ShadowCaster Charters. Three experienced Key West fishing guides with 20+ years on the flats and backcountry. Learn more about us. | Meet the Key West fishing guides of ShadowCaster Charters. Flats and backcountry fishing in the Florida Keys since 2004, for anglers of all skill levels. |
| Trips & Rates title | Key West Fishing Charter Rates \| Half, 3/4, & Full Day Trips | Key West Fishing Charter Rates: 4, 6 and 8 Hour Trips |
| Trips & Rates description | Key West flats fishing charter rates from $700. Half day, 3/4 day, and full day trips for 1-4 anglers. Rods, tackle, bait, and license included. Book now. | Key West fishing charter prices: 4 hours $700, 6 hours $950, 8 hours $1,200 for up to 4 anglers. Rods, bait, tackle and fishing license included. |
| Fishing Reports title | Key West Fishing Reports \| Key West Flats Fishing | Key West Fishing Reports: What's Biting Now |
| Fishing Reports description | Current Key West fishing reports from ShadowCaster — what's biting, changing weather patterns and what to expect on the flats and in the Backcountry. | Recent Key West fishing reports from ShadowCaster Charters captains: what's biting on the flats and in the backcountry, with catch photos and conditions. |

  Note: the Trips & Rates description and the cost FAQ have the prices typed in. If prices change in Settings → Trips & Prices, update those two by hand.
- **"Give each report its own title that leads with the fish, and keep every address."** 26 reports shared 13 titles. Each now has its own title, built from the fish named in the report or, where the text names none, the fish in its photos. Two reports name no fish and show none, so their titles carry a [PLACEHOLDER]. Addresses unchanged.

| Address | Old title | New title |
|---|---|---|
| /summer-fishing-2/ | Summer Fishing | Tarpon, Permit and Bonefish: A Summer Grand Slam, August 2009 |
| /summer-fishing/ | Summer Fishing | Permit and Blacktip Sharks: Summer Fishing, July 2010 |
| /winter-fishing/ | Winter Fishing | Barracuda and Sea Trout: Winter Arrives, November 2009 |
| /winter-fishing-2/ | Winter Fishing | Light Tackle Winter Fishing, December 2022 (was a placeholder, see 2026-12-09) |
| /1839-2/ | Fishing Report | Jacks, Barracuda and Permit on the Winter Flats, November 2011 |
| /3584-2/ | Fishing Report | Fall Fishing Before the First Cold Front, October 2020 (was a placeholder, see 2026-12-09) |
| /winter-time-fishing/ | Winter Time Fishing | Jacks, Sea Trout and Redfish After the First Cold Front, October 2012 |
| /winter-time-fishing-2/ | Winter Time Fishing | Trout, Jacks, Snapper and Barracuda: First Cold Front, December 2024 |
| /change-in-the-weather/ | Change in the Weather | Barracuda on the Flats as the Weather Cools, October 2016 |
| /change-in-the-weather-2/ | Change in the Weather | Snapper, Sharks and Barracuda: Cooler Months Begin, October 2023 |
| /february-fishing-in-key-west/ | February Fishing in Key West | Cobia Almost Every Day: February Fishing in Key West, 2025 |
| /february-fishing-in-key-west-2/ | February Fishing in Key West | Snapper, Jacks, Barracuda and Cobia Between Cold Fronts, January 2026 |
| /september-fishing-in-key-west/ | September Fishing In Key West | Tarpon Between the Rain Storms: Early September 2025 |
| /september-fishing-in-key-west-2/ | September fishing in Key West | Tarpon on Fresh Pilchards: Mid-September 2025 |
| /october-fishing-in-key-west/ | October Fishing in Key West | Tarpon to Snapper: October Variety Season Begins, 2025 |
| /october-fishing-in-key-west-2/ | October Fishing in Key West | Early Morning Tarpon and Bar Jacks, Early October 2025 |
| /october-fishing-in-key-west-3/ | October Fishing in Key West | Early Morning Tarpon During Fantasy Fest, October 2025 |
| /october-fishing-in-key-west-4/ | October Fishing in Key West | Jacks, Snapper and Barracuda: Winter Species Arrive, October 2025 |
| /november-fishing-in-key-west/ | November Fishing in Key West | Tarpon to Mangrove Snapper: November Fishing Begins, 2025 |
| /november-fishing-in-key-west-2/ | November Fishing in Key West | Snapper, Jacks, Cobia and Sharks on Pilchards, November 2025 |
| /november-fishing-in-key-west-3/ | November Fishing in Key West | Cobia, Jacks and Resident Tarpon After the Cold Front, November 2025 |
| /december-fishing-in-key-west-onboard-the-shadowcaster-2/ | December Fishing in Key West onboard The ShadowCaster | Jacks, Mutton Snapper and Big Sharks on the Rock Piles, Late November 2025 |
| /december-fishing-in-key-west-2/ | December Fishing in Key West | Snook and Light Tackle Action in Calm Water, Early December 2025 |
| /late-december-fishing-in-key-west-2/ | Late December Fishing in Key West | Mackerel and a Mixed Bag to Close Out 2025 |
| /tarpon-fishing-in-key-west/ | Tarpon Fishing in Key West | Tarpon Season Kicks Off in Key West, March 2026 |
| /tarpon-fishing-in-key-west-2/ | Tarpon Fishing in Key West | Tarpon Arrive Right on Time, April 2026 |

- **"Combine the three December 19, 2025 reports into one. Forward the other two addresses to it."** Kept /december-fishing-in-key-west/ (the only one of the three with a Google click), combined the three texts and photos into it, titled "Jacks, Snapper, Sharks and Barracuda: December 2025 Roundup". /december-fishing-in-key-west-onboard-the-shadowcaster/ and /late-december-fishing-in-key-west/ (and their old /key-west-fishing-reports/ versions, and /2025/12/19/) forward to it. Finding: the three Dec 19 reports were word-for-word copies of reports from Nov 28, Dec 11 and Dec 17, 2025, so the combined report repeats text that's still live on those three pages. Recommend deciding in Stage 2 whether to keep both.
- **"Add descriptive alt text to the report images."** Every report photo was checked by eye: 295 in-body photos had empty alt text and now describe what's in the picture; each report's main photo now has its own description (new "Main photo description" field in the editor) instead of repeating the report title. Species named only where clearly recognizable; no names or places.
- **Copy fixes.** "Fully-Rigged Fishing Machine!!!" now reads "fully rigged Pathfinder 22 flats boat" (also fixed "Fully-Rigged Flats Vessel" on Spring and Fall and the boat name typo "Pathfinder 22 Backcountry/Backcountry Vessel"). Footer: "Quick Link" to "Quick Links", column titles are no longer headings (SWM standard), "Key West Flat Fishing" to "Key West Flats Fishing", "Charter Fishing Rates" to "Trips & Rates", "Book a Fishing Charter in Key West" now goes to the FareHarbor booking link (it went to the Flats Fishing page), blurb uses the business name and "since 2004", copyright line reads "Copyright © ShadowCaster Charters", added "Website by Saltwater Marketing" (SWM standard). `missed rule` (credit and no footer headings are SWM standards).
- Heading capitalization: headings and page titles now consistently use title case in the source (fixed lowercase "key west", "fishing", "THANKS!", "Asked Question", "To"/"In" mid-heading). The site's stylesheet already capitalizes every word of headings on screen, so the visible change is small; the source change is what Google and screen readers see. Three lead-in lines that end in a colon stay as sentences.
- **"Make the FAQ page's booking button use the same booking link as Book Now."** Done. The Contact page's booking button had the same problem (it went to /key-west-flat-fishing/), so it now uses the booking link too.

### 4. FAQ additions
- Added 7 questions and replaced 2 ("What Will We Catch?" became "What Will We Catch, And When?"; "What If The Weather Is Bad On Our Fishing Day?" became "What Happens If The Weather Turns?" with the original answer kept and expanded). Facts come only from Capt. John's notes and what the site already says. Permit is left out of the season list so the FAQ doesn't promise it. The evening tarpon answer has a [PLACEHOLDER] for its price and how to book it.
- FAQPage structured data covers all 19 questions, matches the page exactly, and passes the schema.org validator with 0 errors and 0 warnings. Markdown links are now stripped from the structured data. Awaiting Capt. John's approval (Danny sends it) before this goes live.

### Open for Andre
- Home meta description still says "20+ years" (left as instructed).
- New graphic needed for the three photos with "20+ Years Local Experience" printed on them.
- Google Business Profile is named "ShadowCaster Flats Fishing" and FareHarbor's company name is "Shadow Caster Charters"; both differ from "ShadowCaster Charters". Changing them happens outside the repo (a GBP name change can trigger re-verification).
- The site says a weather cancellation gets a 100% refund; FareHarbor's policy says "a full refund or credit". Confirm which one is right.
- keywestfishingtrips.com: set the registrar forward to https://keysflatsfishing.com, permanent (301), with path forwarding on.

## 2026-12-09: Stage 1 goes live, FAQ held back

- **"make it live"**, then chose: "Publish everything except the new FAQ answers, which wait for Capt. John's approval. The two report titles get neutral wording with no placeholder (e.g. 'Light Tackle Winter Fishing, December 2022'). No placeholders go live."
- The account owner asked for this directly, so it merges to `main` without Andre's preview review (overrides the normal rule for this release only). Andre's open items above still stand.
- FAQ answers on the live site are back to the originals. Kept: "Asked Questions" heading, ShadowCaster Charters spelling, new page title, and the booking button now goes to FareHarbor. The full new FAQ (7 added, 2 rewritten, FAQPage schema checked) is saved on branch `stage-1-faq` for Capt. John's approval; the evening tarpon answer still needs its price and how to book.
- /winter-fishing-2/ is now "Light Tackle Winter Fishing, December 2022"; /3584-2/ is now "Fall Fishing Before the First Cold Front, October 2020". No placeholder text is published. `missed rule`: placeholders must never reach a live page; release check is now `grep -r PLACEHOLDER src` returning nothing.

## 2026-12-09: Stage 1 wrap-up

- **"Home description: replace '20+ years on the water' with 'since 2004'... Andre approves this one change. Leave the home title as is."** Home meta description now reads "...Tarpon, permit, sharks, and more. On the water since 2004. Book your trip today". "On the" kept so the sentence still reads. Title untouched.
- **"Swap each one for an existing site photo with no text that fits the spot. Don't create new graphics."** Four images, not three, carry the "20+ Years Local Experience" badge (group-20-1-1 was missed in the Stage 1 list, `missed rule`). Swaps, all to existing clean framed photos:
  - `group-61-3-2.webp` (home About section, site default/social image, cover of 6 reports: reopening-of-key-west, change-in-the-weather-2, 3584-2, new-year-2020, august-2020, summer-2021) → `group-45-1.webp` (two anglers with a tarpon on the flats). Alt text updated.
  - `group-20-1-1.webp` (Key West Flats Fishing, rates section) → `group-20-1.webp` (two anglers with a jack). Old alt described the wrong photo; fixed.
  - `reports/2026-01-group-20.webp` (in-body photo, /labor-day-weekend/, a permit report) → `mask-group-66.webp` (angler wading the flats with a fish on).
  - `reports/2026-01-group-20-3.webp` (in-body photo, /summer-2013/, a tarpon report) → `group-45-1.webp`.
  - The badge files stay in the repo because old WordPress image addresses forward to them; no page shows them.
- **TripAdvisor:** the listing page returns 403 to automated reads, so name and A&B Marina could not be seen. The old site's own TripAdvisor links use this listing with TripAdvisor's name slug "ShadowCaster_Flats_Fishing-Key_West", so it stays in sameAs, switched to that full address. Still to confirm by hand in a browser (open for Danny/Andre).
- **"Run PageSpeed... fix anything simple holding a page under 90."** Live phone scores were 76 to 82 (Lighthouse 12, PageSpeed settings; the PageSpeed API was over its daily quota). All the blocking time was GTM and the GA4/Google Ads tags inside it, which loaded 50 ms after page load. Switched to SWM's standard delayed GTM loader (first scroll, tap, click or key press, or 4 seconds after load). `missed rule`: the migration had the delay but not SWM's standard timing. Every tag still fires; visitors who leave within 4 seconds without touching the page aren't recorded, so tell whoever manages the Google Ads account that visit counts can dip slightly. No tags are hard-coded; GTM only.
- **Pre-share check (live, 207 sitemap pages, 554 internal links and images):** all pages load, no broken links or images, one H1 each, unique titles, footer credit on every page, no placeholder or Capt. Justin text. Fixed: an emoji in /post-thanksgiving-fishing/ (`missed rule`, no emojis), a broken link in /may-19-2008/ (now plain text), an external link without a new tab in /tarpon-fishing/, and an empty TripAdvisor link in /zysics-annual-fishing/. Left as is: emojis and "Shadow Caster"/"Shadowcaster" inside guests' Google reviews on the home page (real reviews stay word for word). Open: /key-west-cold-front-fishing-report/, /fishing-report-january-19-2008/ and /key-west-back-country-fishing-report/ have the same text word for word (from WordPress); combining them needs a Search Console check first.
- Sitemap: includes /december-fishing-in-key-west/ and the two retitled reports; none of the 207 sitemap addresses is a forwarded address, and every one returns 200.
- Old merged `claude/*` branches: deleting them is blocked from Claude's session (GitHub refuses branch deletion through this connection). To do by hand in GitHub → Branches.

## 2026-12-21: New Google reviews widget, Tripadvisor scrape

- **"can you update the google review widget on the website to this"** (SWM Google reviews embed, client slug `shadowcaster-flats-fishing`). The home page reviews section now shows the embed's Google widget, loading live from SWM's review service (183 reviews, 5.0 on Dec 21). Built into the site (scoped styles in `site.css`, script in `site.js`) instead of pasted as a separate page, so it can't restyle the rest of the site. Changes from the raw embed: grey text uses the site's text colour (`no grey text` rule); the widget's business name shows "ShadowCaster Charters" (the Google listing is still named "ShadowCaster Flats Fishing", open item above); reviews load shortly before the section scrolls into view, to protect PageSpeed.
- The 19 hand-copied Google reviews and their photos are removed from `reviews.json` (the live widget replaces them). Tripadvisor reviews stay below the Google widget in the same card style, with a "See all reviews" link to the listing. The review counts and rating in structured data are unchanged.
- Decap: the reviews list is relabelled "Tripadvisor reviews shown on the site (Google reviews load automatically from Google)" and only offers Tripadvisor.
- **"for their trip advisor one, do a scrape to add the latest reviews if possible"**: not possible. Tripadvisor refuses automated reads (403), same as Dec 9. Tripadvisor reviews are unchanged (newest: Kwin_Go_Travel, July 24, 2026). To add newer ones, paste them in (name, date, title, text) or add them in Decap.
- Fixed while there: hidden screen-reader labels in the review cards let the page be scrolled sideways by script (already the case on the live site). `missed rule` (pre-share check: nothing scrolls sideways).
- **"put back the write a review please it's important. then push it all live then send me the link for review"**: the "Write a review" button (Google and Tripadvisor options) is back, centred above the Google widget. `missed rule`: don't remove a working feature that wasn't part of the ask. The account owner asked for this directly, so it merges to `main` without Andre's preview review (overrides the normal rule for this release only).
- **"make that change please"**: the Google option under "Write a review" now goes to Google's own review link (`search.google.com/local/writereview`, same place ID) instead of the Trustindex address, so it keeps working if Trustindex is cancelled. Published straight to `main` at the account owner's request.

## 2026-12-23: Google and Tripadvisor reviews back together

- **Capt. John, Dec 21: "I liked the old way Google and TripAdvisor reviews were together. It showed 5star for over 300 reviews. Now just shows google number 186"**. He has no Trustindex login (Dec 23), so the old layout is rebuilt here: All / Google / Tripadvisor tabs, one slider, and a combined bar. `missed rule`: a redesign of a section keeps what it already showed.
- Google reviews still load live from SWM's review service (newest 40 with text), two Google cards to each Tripadvisor card. If the feed is down, the Tripadvisor cards still show and the Google tab hides.
- The bar reads "350+ reviews on Google and Tripadvisor": `count` in `reviews.json` (359, from the old Trustindex widget, Nov 2026) rounded down to the nearest 50. Raise `count` by hand when the combined total grows. Tripadvisor reviews are still added by hand in Decap.
- Write a review button kept. Grey review dates and "Read more" text now use the site's text colour.

## 2026-12-23: FAQ additions (approved and published)

- Andre' approved the cost and what-will-we-catch entries once prices were confirmed. Prices match the Dec 8 FareHarbor check logged above ($700, $950, $1,200; taxes and fees added at checkout, so the cost answer says so).
- Six more entries use the answers Capt. John gave in Dec 2026, first drafted on `stage-1-faq`: weather, restaurants, kids, experience, seasickness, what to bring and wear.
- Andre', Dec 23: **"yes make it live"** for all eight answers, using the Dec 8 price check.
- Left out: "How Does The Evening Tarpon Trip Work?" until Capt. John gives the price and how guests book it.
- If prices change in Settings > Trips & Prices, update the cost FAQ and the Trips & Rates description by hand.
