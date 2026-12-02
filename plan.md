# Innerheal Therapy — multipage refresh plan

The existing approved project and calm editorial wellness design remain the base. The owner explicitly declined managed server/database capabilities; keep the project static. The admin is a browser-local demo, not password-protected. Do not embed the requested password in browser code. Leave a labelled Google Form booking hook until the owner supplies a form URL; retain the current verified Tealfeed booking link as the working option.

## Implementation
- Use React/Vite with static prerendering (`renderToString` at build time) to produce substantive initial HTML for each public route and route-specific metadata. Rehydrate for existing interactions; keep `/admin/` noindex. Build without a production application server.
- Public routes: `/`, `/services/`, `/about/`, `/team/`, `/visit/`, `/journal/`, and three article routes for starting therapy, couples therapy, and sound healing. Add `/404.html` for unknown paths and update the route manifest, sitemap and robots file.
- Retain the current editable localStorage adapter and add content fields for gallery/media, blog content, Maps links, WhatsApp redirect, and booking/form connection URL. All changes stay local to one browser.
- Use source visuals from the owner-provided Innerheal reference preview: replace the text-and-custom-mark site branding with its transparent logo; retain the existing Google Maps sound-room photo and add only the distinct loaded singing-bowl and cushion-room photos. Crop the latter to remove partial bystanders, visibly attribute all Google Maps photos, and link the credit to the supplied Maps profile. Exclude broken image entries.
- Use verified Google Maps address and hours, rating/review counts with a date/source note, and exact user-supplied map link. Prefer the Maps Banjara Hills pin; do not claim the superseded/conflicting Film Nagar address as current. Make the phone-to-WhatsApp redirect available without claiming WhatsApp was independently verified.

## SEO, AEO, GEO
- Put meaningful page body content, canonical, description/title, Open Graph/Twitter metadata in each prerendered HTML file. Use the active published project host `https://innerheal-usgqcpk4.manus.space` for canonical/social URLs and the sitemap. The business domain `https://innerhealtherapy.com` still serves the existing website; use it for this project only after the owner connects it here. Avoid internal Preview URLs.
- Add an XML sitemap and policy-consistent robots file; exclude `/admin/` and duplicate/demo URLs from indexing.
- Add `MedicalBusiness`/`LocalBusiness` JSON-LD based only on Google Maps facts (name, location, telephone, hours, public profile URL); FAQ/Article markup only where visible page content supports it.
- Build intent-matched service, clinician, location, and FAQ/blog pages. Use plain-language, locally relevant answers and non-clinical schema/claims. Avoid rankings, outcomes, credentials, prices, and actual-traffic claims unless verified.
- Research five comparable Indian therapy/wellness brands and use their publicly observable SEO/conversion patterns as hypotheses, not proof of traffic. Incorporate a cited competitor report after research returns.

## Demo admin / booking boundary
The dashboard remains static and browser-local. It will say clearly “Demo only—not access protected; do not store sensitive information.” Do not implement `admininnerpass` as client-side “security.” Booking continues to use the source-verified Tealfeed booking page; a separate Google Form embed/redirect remains an owner-configurable placeholder pending a URL. No booking submission or customer-data collection will be simulated.

## Main modules
- `src/App.jsx`: route selection and shared site shell/public home.
- `src/InnerhealPages.jsx`: page layouts, service/team/location pages, article content.
- `src/data.js`: service, contact, reviews, Maps/social media and blog records, demo adapter.
- `src/Admin.jsx`: local dashboard with warning and media/content editing.
- `src/styles.css`: existing visual system with responsive multipage styles.
- `scripts/prerender.mjs`: emit route HTML with metadata and body markup at build.
- `public/sitemap.xml`, `public/robots.txt`, `public/manus-routes.json`: public page discovery and route manifest.

## Visual direction
Retain the contemporary editorial direction, but make the brand system deliberate and consistent rather than relying on repeated italic headlines and abstract wellness slogans. Use the established DM Serif Display + DM Sans pairing with a clear scale, mostly roman display emphasis, readable supporting copy and visible keyboard focus. Keep the supplied wordmark artwork and its current lockup unchanged; the new PDF shows alternatives but does not identify a selected logo or typeface.

Map the founders' stated color meanings to a restrained, accessible semantic palette: deep blue for trust, wayfinding and primary actions; turquoise for limited healing/sound-work accents; green for freshness and care; warm yellow for small joyful highlights; calm neutral paper grounds for long reading. Do not use yellow for small text on pale backgrounds. Preserve the liked direct Instagram embeds and captions, and use an explicit source-link preview rather than invented post artwork when an embed is unavailable. Use the clinic's credited photographs where they add truthful context; the homepage instead uses an original, clearly labeled editorial illustration of attentive therapy conversation, not a depiction of actual staff or clients. Preserve the supplied logo artwork and lockup. Keep motion subdued, respect reduced-motion preferences, and make controls usable with keyboard and touch.

## Agency audit implementation scope
- Address the completed five-role audit's highest-impact findings across the homepage, services, team, visit, journal and article templates: repetitive display treatment, undersized mobile/support copy, contrast, focus-visible states, repeated room photography, unclear action labels and unverified opening-hours structured data.
- Keep practical facts and health claims source-backed; retain the demo-only local admin and the unconnected Google Form notice. Show Maps hours, if visible, only as the listing's hours with the existing caveat; omit them from structured data.
- Commit and push the redesign to a new GitHub branch only. Keep `main` and the Manus remote unchanged. A Cloudflare Pages preview must not be claimed unless the project is configured and the branch deployment is verified.
