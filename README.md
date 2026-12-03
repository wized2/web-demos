# Website demos for client pitches

Eight responsive demo sites with working interactions, plus a gallery page that previews each one at phone, tablet and desktop width.

| Folder | Demo | What works |
| --- | --- | --- |
| `sites/digital-store` | Loop Supply, gadget store | Filters, sort, quick view, cart drawer, checkout confirmation |
| `sites/cafe` | Hawthorn Lane Coffee | Menu tabs, live order slip, open-now indicator |
| `sites/restaurant` | Angeethi Karahi and BBQ | Spice dial, menu filters, reservation form |
| `sites/barbershop` | Marlow & Pike | Service, barber and time-slot booking |
| `sites/gym` | Forge Hall | Timetable, plans toggle, starter-week builder |
| `sites/real-estate` | Lattice & Lot | Listing filters, payment calculator, viewing request |
| `sites/dental-clinic` | Wren & Alder Dental | Accordion, FAQ search, appointment request |
| `sites/boutique-hotel` | Orchard House | Room details, booking with running total |

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Deploy

Any static host works: GitHub Pages, Vercel, Netlify. Point it at the repository root. Each site is also deployable on its own from `sites/<name>/`.

## Make one yours

- Replace the placeholder name, prices, hours and address in each `index.html` and `app.js` (or `script.js`).
- Photos: sites with photo slots use `<div data-slot="...">` with an `<img>` inside. Replace the `src` with the client's own image, or call `hallmarkSlots({ hero: 'photo.jpg' })`. Stand-in photos are hotlinked from Wikimedia Commons and credited in each footer; replace them before a real launch.
- Colours and fonts live in each site's `tokens.css`.
- Each footer carries "Demo website concept". Remove it when the site becomes real.

Designed with the Hallmark design skill.
