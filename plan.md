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
Retain the existing contemporary editorial wellness direction: generous space, warm paper, forest green, serif display typography paired with clean sans-serif UI, asymmetrical imagery, fine botanical/halo motifs. Keep cream and deep green as the foundation; shift the secondary clay accent toward muted logo gold and add restrained olive/teal details. The reference preview's CSS did not render, so palette choices follow the supplied logo, not an unverified page-wide color scheme. Maintain subdued, respectful motion; honor reduced-motion preferences and keep navigation/buttons immediately usable.
