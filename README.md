# TRANSFER TO UK — website

Static, responsive website in Ukrainian. No framework or build step is required.

## Run locally

Open `index.html` in a browser or serve the repository with any static web server.

## Deploy to Vercel

Use the repository as a static project. Framework preset: **Other**. Build command: empty. Output directory: `.`.

## Unified booking form

The booking section uses one form with two modes:
- **Passenger trip:** direction, departure and arrival cities, travel date, passenger count, contact name and phone.
- **Parcel delivery:** direction, departure and arrival cities, estimated weight, parcel contents, sender and recipient contacts.

The parcel section's destination and parcel-type selector transfers its choices into the unified form. Both modes prepare a structured WhatsApp message to **+380 988 536 842**. Visitors review and send the message themselves; form submissions are not stored by this static website.

## Media and brand assets

- `transfer-to-uk-desktop-4k-under-25mb.mp4` — desktop hero video. Loaded only on desktop.
- `london-mobile.mp4` — mobile hero video. Loaded only on mobile.
- `london-poster.webp` — shared video poster and social preview.
- `assets/transfer-to-uk-passengers.jpg` — passenger-service card photo.
- `assets/transfer-to-uk-parcels.jpg` — parcel-service card photo.
- `assets/transfer-to-uk-round.webp` — brand emblem used in the header and footer.
- `favicon.svg` — custom minimal route mark.

The hero videos respect the device's reduced-motion preference. The page uses local photography and inline SVG icons; no remote stock-photo URL is needed.

## Content to confirm before launch

Confirm the actual departure schedule, destination coverage, passenger and baggage conditions, parcel terms, and the intended WhatsApp contact.
