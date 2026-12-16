# TRANSFER TO UK — website

Static, responsive website in Ukrainian. No framework or build step is required.

## Run locally

Open `index.html` in a browser or serve the repository with any static web server.

## Deploy to Vercel

Use the repository as a static project. Framework preset: **Other**. Build command: empty. Output directory: `.`.

## Unified booking form

There is one booking form with two modes.

### Passenger trips

The passenger direction can be selected both ways:
- Ukraine to United Kingdom
- United Kingdom to Ukraine

The departure and arrival city selectors are rebuilt to match the selected direction. Known cities shown on the site are Lviv, Ivano-Frankivsk, London, Canterbury and Maidstone. Each selector also has **Other city**, which opens a custom city field.

Passenger details: date (today or later), passenger count, optional pickup / drop-off address, name and phone.

### Parcel delivery

The current parcel service flow is Ukraine to United Kingdom. It collects the information needed for a useful first enquiry:
- Sender's city and UK destination city (including an **Other city** option).
- Parcel type: documents, personal belongings, or box / parcel.
- Contents description (required) and approximate weight (optional).
- Recipient's full UK street address, house / flat and postcode.
- Sender's full name and phone.
- Recipient's full name and phone.

The Dolyna / Nova Poshta handover point is shown in the parcel information section on the page. It is intentionally not repeated as a form field or in the WhatsApp request. It is the carrier's intake point, not the sender's city.

Both modes prepare a structured WhatsApp message to **+380 988 536 842**. Visitors review and send the message themselves; form submissions are not stored by this static website.

## Media and brand assets

- `transfer-to-uk-desktop-4k-under-25mb.mp4` — desktop hero video. Loaded only on desktop.
- `london-mobile.mp4` — mobile hero video. Loaded only on mobile.
- `london-poster.webp` — shared video poster and social preview.
- `assets/transfer-to-uk-passengers.jpg` — passenger-service card photo.
- `assets/transfer-to-uk-parcels.jpg` — parcel-service card photograph.
- `parcel-hero.jpg` — dedicated parcel-section hero image.
- `assets/Mercedes-Benz Sprinter vid Westminsterpalatset.png` — uploaded photo for the personal-contact section.
- `assets/transfer-to-uk-round.webp` — brand emblem used in the header and footer.
- `favicon.svg` — custom minimal route mark.

The hero videos respect the device's reduced-motion preference. The page uses local photography and inline SVG icons; no remote stock-photo URL is needed.

## Content to confirm before launch

Confirm the actual route availability / schedule in both passenger directions, destination coverage, passenger and baggage conditions, parcel terms, the precise carrier handover point in Dolyna, and the intended WhatsApp contact.


## Audit notes

The parcel section uses its dedicated `parcel-hero.jpg` image. The route graphic uses inline SVG, not an external stock-photo request. The booking calendar is a viewport-centred accessible dialog with keyboard focus handling. Hero video playback is skipped when the browser requests reduced motion, data saving, or reports a 2G connection. Scroll reveals, staggered route panels, and small hover transitions respect the reduced-motion preference.

The static form does not store or automatically submit personal data. It builds a WhatsApp message addressed to the listed contact; the visitor must review and send it in WhatsApp.


## Interface iconography

Action icons use inline SVG paths with a shared stroke style. Text-only arrow glyphs are not used as decorative icons; route direction is written as plain text, and the route graphic remains a purpose-drawn inline SVG.
