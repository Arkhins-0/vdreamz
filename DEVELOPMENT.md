# VDreamz Caters website: development notes

The one-page website for VDreamz Caters, Koyambedu, Chennai. It is built with Next.js 16 and the App Router.
Everything on the page comes from the company letterhead in `brand/letterhead.pdf`.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Online

Live at **https://vdreamzcaters.com** (Vercel project `vdreamz`, team `arkhins-team`).

- To publish changes, run `vercel deploy --prod` in this folder.
- Visitors are counted with Vercel Web Analytics (free allowance; no cookies). See them in the Vercel project's
  **Analytics** tab. If the tab shows an **Enable** button, press it once.
- Visitor speed is measured with Vercel Speed Insights (the project's **Speed Insights** tab).
- The link-preview picture is drawn by `app/opengraph-image.tsx`. If the domain changes, change `metadataBase` in
  `app/layout.tsx` and the address in that file.

## Where things are

| What | File |
| --- | --- |
| Phone, email, address, FSSAI, the list of occasions | `lib/site.ts` |
| Photos (which one goes where, and its description) | `lib/photos.ts`, `public/photos/` |
| Menu list | `components/Menu.tsx` |
| WhatsApp / email message visitors start with | `enquiry` in `lib/site.ts` |
| About, serving styles, booking steps, FAQ | `components/About.tsx`, `Services.tsx`, `Steps.tsx`, `Faq.tsx` |
| Colours and fonts | `app/globals.css`, `app/layout.tsx` |
| Logo images | `public/` (cut from the letterhead) |

## For the owner to check

- **WhatsApp:** the WhatsApp buttons open a chat with **96981 48486**, with a message already written. Check that this number is on WhatsApp.
  If it isn't, change `phoneIntl` in `lib/site.ts` to the WhatsApp number.
- **Menu:** the menu list (welcome drinks, tiffin, leaf meals, starters, North Indian, sweets) is typical Chennai
  catering, not your actual menu. Correct it in `components/Menu.tsx`.
- **Photos:** all photos are VDreamz's own, from their events, chosen from the set they sent. Bottle labels were
  cropped out of the leaf and chicken-fry photos. To change a photo, replace the file in `public/photos/` (keep the
  name) or add a new one and point to it in `lib/photos.ts`.
- **Wording:** the About text, the serving styles (leaf service, buffet, live counters, bulk orders), the booking
  steps and the FAQ answers describe a typical Chennai caterer. Check each one matches how you work.
- **Map:** "Open in Google Maps" searches for the address. If it doesn't land on your kitchen, replace `mapsUrl` in
  `lib/site.ts` with your Google Maps share link.
