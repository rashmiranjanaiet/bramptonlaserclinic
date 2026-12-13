# Brampton Laser Clinic

Single-page Next.js redesign for Brampton, Ontario. The homepage is statically rendered with client-side controls for the featured treatments, consultation demo and two interactive WebGL scenes.

[Desktop preview](screenshots/desktop.jpg) · [Mobile preview](screenshots/mobile.jpg) · [Technology illustration](screenshots/technology.png)

## Local setup

Use Node.js 22 or 24 LTS and npm. The project was also built locally on Node.js 26.5.0. No API keys or environment variables are required.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To reproduce the production preview, stop the dev server and run

```sh
npm run check
npm run build
true
```

Run `true

## Project map

- `app` holds the App Router page, global design tokens, responsive rules, metadata, structured data, robots and sitemap.
- `data/clinic.ts` holds navigation, services, phone, address, prices and questions.
- `components/layout` and `components/sections` contain navigation, the feature slider, service previews, before and after comparisons, skin-layer controls and consultation demo.
- `components/animations` coordinates Lenis and GSAP ScrollTrigger. The technology section uses CSS sticky positioning with a scroll-driven camera.
- `components/three` and `shaders` contain the spline, optical ribbon, particles, laser aperture and animated layer geometry. All meshes are procedural. The skin diagram is illustrative and cannot be used to predict treatment depth, suitability or results.
- `public` contains local artwork. Next Image handles responsive resizing. The small comparison images stay in their original paired files and use CSS clipping.
- `scripts/test.mjs` exercises the production site, including axe, form validation, keyboard input, image decoding, mobile navigation and fallbacks.

The stack uses Next.js 16, React 19, TypeScript 5, Tailwind 4, Three.js 0.181, React Three Fiber 9, Drei 10, Motion, GSAP, Lenis, Lucide, Geist and Instrument Serif. See package.json for ranges and package-lock.json for exact resolutions.

## Design and content decisions

The [original website](https://www.bramptonlaserclinic.com/) separates services across a carousel and several galleries, with different phone numbers in the header and introduction. The redesign gives visitors one service index, pricing by treatment area and a direct telephone link. It uses the original red footer logo on white and the original light logo on black. The browser icon uses the original mark.

- “Laser Hair Removal” leads the feature carousel. “Welcome to Our Website!” remains the introduction. “Mircoblading” and “Last Lift” in the old carousel use the spellings “Microblading” and “Lash Lift” from the [treatment index](https://www.bramptonlaserclinic.com/treatment.html).
- The header lists 647-709-2737 and 10416 Airport Rd, Brampton, ON L6R 3J6. The old introduction also mentions 647-893-3806. Confirm the preferred contact before launch. The old location.php endpoint returned HTTP 500.
- Rates come from the [price list](https://www.bramptonlaserclinic.com/price.html) and [Dermaloca Facials](https://www.bramptonlaserclinic.com/dermaloca-facials.html). Each listed six-session package costs five single sessions. Update the data and calculation together if that changes.
- The [Dermaloca Facials page](https://www.bramptonlaserclinic.com/dermaloca-facials.html) supplies the five facial names, descriptions, durations, prices and photographs. The local redesign includes a dedicated seventh page with an image for each facial. The price page includes original body-area illustrations for all 20 hair removal entries and photographs for both photo facial entries.
- The [testimonials page](https://www.bramptonlaserclinic.com/testimonials.html) says “Coming Soon”. No authentic reviews were available for a carousel. No review ratings, opening hours, valid social destinations, privacy policy or other legal links were supplied on the inspected pages.
- The hero portrait is AI-generated editorial artwork. It depicts no patient outcome. The remaining service images come from the existing clinic site. The [comparison source](https://www.bramptonlaserclinic.com/skin-rejuvenation.html) credits Haneef Alibhai, MD and Sean Doherty, MD. These examples belong to outside physicians. Confirm photographic reuse permissions and patient consent for this publication before going live. No verified interior photography was available.
- The form validates locally. No personal details are stored or submitted and no appointment is booked. The phone links are the live contact method. A real booking integration requires an approved endpoint, server-side validation and privacy disclosures.

## Vercel

1. Put the contents of this project directory in a dedicated private repository. Exclude node_modules, .next and local environment files.
2. In Vercel, import that repository and select the Next.js preset. Use the directory containing package.json as the root. Use the default output, npm ci and npm run build.
3. Deploy a preview. Check the phone number, prices, medical copy, photo permissions and any required legal disclosures with the clinic. Keep the demo notice until a booking integration is available.
4. Preserve the four legacy clinical-library HTML paths and their linked PDFs on the original host or migrate them and update the links in app/page.tsx before moving the domain. The preview uses live links. Update the site constant if the canonical domain changes.
5. After review, promote the approved build and connect the domain. Check the sitemap, robots file, image optimizer, mobile controls and redirects on the production host.

## Verification scope

The Chrome suite checks horizontal overflow at 1920, 1440, 1280, 1024, 768, 430, 390 and 320 pixels. It also exercises animation-enabled desktop and mobile rendering, reduced motion, no WebGL, and basic no-JavaScript use. The automated accessibility scan covers the page state after form validation. It does not establish complete WCAG compliance. Local paint timings are diagnostic only. Real-device frame rates, Safari, Firefox and a hosted Lighthouse audit remain unverified.

## Original media and research archive

- `public/original-images` contains 348 raster assets copied from the original site. `data/originalImages.ts` inventories 316 JPEG files with the original URL, dimensions and category. The Image Gallery renders 309 photo files and thumbnail variants. A thumbnail and a full-size file may show the same subject, so the 309-file count does not represent 309 unique patients or results.
- `public/pdf` contains the 39 research PDFs that were accessible from the original clinic site. The Clinical Studies page links to all 39 local files in the original four categories. The files were byte-for-byte checked against the downloaded originals.
- The gallery and treatment pages identify clinical examples credited to outside practitioners. The imagery is an archive of the original site's published media and does not claim those treatments were performed at Brampton Laser Clinic.
