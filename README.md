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
- Ukraine → United Kingdom
- United Kingdom → Ukraine

The departure and arrival city selectors are rebuilt to match the selected direction. Known cities shown on the site are Lviv, Ivano-Frankivsk, London, Canterbury and Maidstone. Each selector also has **Other city**, which opens a custom city field.

Passenger details: date (today or later), passenger count, optional pickup / drop-off address, name and phone.

### Parcel delivery

The current parcel service flow is Ukraine → United Kingdom.

- The sender enters the city they are sending the parcel from.
- The destination city is selected from London, Canterbury, Maidstone or **Other city**.
- Parcel type: documents, personal belongings, or box / parcel.
- Optional estimated weight and contents.
- Required UK recipient address and phone.
- Sender name and phone for contact.

**Important:** Dolyna is not the sender's city. It is the carrier's parcel handover point: Nova Poshta branch No. 1, Dolyna. The form shows it separately and includes it in the WhatsApp request as the carrier handover point.

Both booking modes prepare a structured WhatsApp message to **+380 988 536 842**. Visitors review and send the message themselves; form submissions are not stored by this static website.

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

Confirm the actual route availability / schedule in both passenger directions, destination coverage, passenger and baggage conditions, parcel terms, the precise carrier handover address in Dolyna, and the intended WhatsApp contact.
