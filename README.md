# Dr. Jain’s Family Health Center

A responsive, single-page clinic website built with the Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide icons, and Vercel Analytics.

## Editing clinic content

Clinic details live in one place: `lib/clinic-content.ts`. Edit that file to update contact details, address, consultation hours, service categories, FAQs, the patient journey, offer, review placeholder, and gallery captions. To remove the seasonal Geriatric Week announcement and offer card, set `offer.enabled` to `false`.

The website does not collect appointment requests or provide online booking. Calls, WhatsApp messages, and directions are linked directly; contact clicks emit Vercel Analytics events (`clinic_call_click`, `clinic_whatsapp_click`, and `clinic_directions_click`).

## Assets to supply before launch

- The clinic’s approved heart-and-family logo artwork (SVG preferred; transparent PNG also works).
- An approved, current portrait of Dr. Jinal Jain.
- Real clinic photographs: consultation room, reception, and interior. The gallery and portrait areas are labeled placeholders; no stock or generated people are used.
- Real patient reviews with explicit permission to publish, if testimonials are desired.
- The clinic’s verified Google Business review URL, if it differs from the current search link.
- Verified map coordinates and confirmed operating days, if precise geo markup or weekday-specific opening hours are required. Neither was included in the supplied brief, so the site does not guess them.

## Design and SEO

Colors, layout, motion, and responsive rules are in `app/globals.css`; font loading, page metadata, canonical URL, and theme color are in `app/layout.tsx`. Physician, clinic/local-business, and FAQ structured data are in `app/page.tsx`. The map iframe and directions link use the supplied street address.
