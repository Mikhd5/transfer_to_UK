# TRANSFER TO UK — website

Static, responsive website in Ukrainian. No framework or build step is required.

## Run locally

Open `index.html` in a browser or serve the repository with any static web server.

## Deploy to Vercel

Use the repository as a static project. Framework preset: **Other**. Build command: empty. Output directory: `.`.

## Unified booking form

All requests use one form with two modes.

### Passenger trip

- Departure city: Lviv, Ivano-Frankivsk, Dolyna, or another city.
- Destination: London, Canterbury, Maidstone, or another city.
- Travel date (must be today or later).
- Passenger count (1–9+).
- Arrival / drop-off address.
- Passenger name and contact phone.

### Parcel delivery

- Drop-off point is fixed to Dolyna, Nova Poshta branch No. 1.
- Destination: London, Canterbury, Maidstone, or another city.
- Parcel type: documents, personal belongings, or box / parcel.
- Approximate weight (optional).
- Recipient's full UK delivery address and phone.
- Parcel contents / description (optional).

The parcel information section only displays the fixed drop-off point and receiving contact in Dolyna. Its call-to-action switches the unified form to **Parcel** mode and pre-fills the departure point. There is no second parcel form or selector.

Both modes prepare a structured WhatsApp message to **+380 988 536 842**. Visitors review and send the message themselves; form submissions are not stored by this static website.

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

Confirm the actual departure schedule, destination coverage, passenger and baggage conditions, parcel terms, drop-off point details, and the intended WhatsApp contact.
