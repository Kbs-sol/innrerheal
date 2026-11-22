# Innerheal Therapy — approved implementation plan

Blueprint approved. Build a premium single-page clinic site plus `/admin`, using a lightweight Vite/React front end without a database for now. Keep editable content in a typed/structured localStorage adapter with defaults in one data module and a replaceable repository interface. Public sections: hero, services, team, testimonials, FAQ, booking/contact, verified clinic location/map; admin CRUD/edit forms for services, testimonials, contact, hours, and gallery. Clearly label placeholder info and avoid invented contact channels, credentials, fees, or unverified reviews. Keep source mismatches visible rather than silently merging them.

## Project structure
- `src/main.jsx`: routing between public site and `/admin`.
- `src/App.jsx`: responsive public landing page, accessible navigation and sections.
- `src/Admin.jsx`: dashboard tabs, forms, image URL/upload preview, save/reset actions.
- `src/data.js`: verified seed data, source notes, localStorage-backed adapter.
- `src/styles.css`: responsive type, colors, motion, layout, reduced-motion styles.
- `public/manus-routes.json`: route manifest.

## Design
Three tails alternatives: Mediterranean boutique calm (<0.10); editorial wellness journal (<0.10); clinical minimalism (<0.10). Choose editorial wellness journal. **Movement:** contemporary editorial wellness with tactile paper and quiet gallery spacing. **Principles:** gentle hierarchy, human warmth, clear provenance, generous breathing room. **Color:** warm chalk, deep forest, muted celadon, and clay accent signal steadiness without overmedicalizing. **Layout:** oversized left-aligned typography, asymmetrical image/text pairings, long editorial bands instead of identical cards. **Signature:** fine botanical linework, sun-disc/halo, tiny source/status chips. **Interaction:** reduced-friction anchor navigation, clear booking handoff, unobtrusive admin controls. **Animation:** restrained fade/slide reveals and hover lift; no scroll-jacking; honor reduced motion. **Typography:** elegant serif display (Georgia fallback) paired with system sans for body/UI; fluid type scale. **Essence:** a human-first Hyderabad therapy practice offering a grounded place to reconnect; warm, thoughtful, inclusive. **Voice:** intimate, steady, unhurried. Example: “A little more room to feel like yourself.” “Begin with a conversation.” **Wordmark:** lowercase innerheal paired with a hand-drawn halo/leaf mark. **Signature color:** deep botanical green.

## Implementation boundaries
- Seed content must be attributable to official website or public listings; listing disagreements (address and hours) are shown as conflicting/unconfirmed, not reconciled by assumption.
- Site is previewable, mobile/desktop responsive, and admin state persists locally only; mark demo mode and database connection as future work.
- Booking uses the official live booking URL. Map directions open the supplied Film Nagar listing link, but confirm the official website address mismatch in a note.
