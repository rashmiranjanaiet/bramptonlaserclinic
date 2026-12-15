# Brampton Laser Clinic

Multi-page clinic website built with Next.js App Router, React and TypeScript. The consultation form validates details locally. It does not send patient data or reserve appointments. Booking links open the phone dialer.

## Run locally

Use Node.js 22 or 24 and npm. No API keys are required.

```sh
npm ci
npm run dev -- --port 3100
```

Open [localhost](http://localhost:3100). For phone testing, use the network URL printed by Next.js on the same Wi-Fi. Restart the dev server after changing networks so the allowed development addresses refresh.

## Where to make changes

| Task | Start here |
| --- | --- |
| Change phone, address, navigation, services or facial details | `data/clinic.ts` |
| Edit homepage sections | `app/page.tsx` and `components/sections/` |
| Edit header, footer or shared page layout | `components/layout/` |
| Change the booking button | `components/ui/Book.tsx` |
| Edit treatment copy and audience guides | `data/treatmentDetails.ts` and `data/overviewAudience.ts` |
| Edit the price tables | `components/sections/PriceSections.tsx` |
| Update research links | `data/pdfLibrary.ts`, `app/clinical-studies/[topic]/page.tsx` and `public/pdf/` |
| Adjust scrolling or card gestures | `components/animations/` |
| Edit the skin model or rendering | `components/three/` and `shaders/` |

The route directory under `app/` determines the URL. The homepage uses its own layout. Other pages generally use `PageShell`. When adding a service, check its order against the numbered artwork and links in both `HomeTreatmentCarousel` and `Treatments`.

## Styles

The root layout loads `app/globals.css`. Its imports in `app/styles/` preserve the original cascade, so later rules may override earlier ones. Shared colors, spacing and header height live in `base-and-header.css`. Look for a colocated `.module.css` file when changing a single feature. Test narrow and laptop widths after changing shared styles.

## Checks

- `npm run format` formats source files with Prettier. Use `npm run format:check` for a read-only check.
- `npm run check` checks TypeScript. `npm run build` creates the production build.
- `npm test` runs Playwright against the running site on port 3100 using installed Google Chrome. Set `BASE_URL` to test another local port.
- For a production preview, run `npm run build` then `npm start -- --port 3101`. In another terminal run `BASE_URL=http://localhost:3101 npm test`.

## Original media and research archive

- `public/original-images` contains 348 raster assets copied from the original site. `data/originalImages.ts` inventories 316 JPEG files with the original URL, dimensions and category. The Image Gallery renders 309 photo files and thumbnail variants. A thumbnail and a full-size file may show the same subject, so the 309-file count does not represent 309 unique patients or results.
- `public/pdf` contains the 39 research PDFs that were accessible from the original clinic site. The Clinical Studies page links to all 39 local files in the original four categories. The files were byte-for-byte checked against the downloaded originals.
- The gallery and treatment pages identify clinical examples credited to outside practitioners. The imagery is an archive of the original site's published media and does not claim those treatments were performed at Brampton Laser Clinic.
