# Gungun Makeover Studio

A React and Vite website for Gungun Makeover Studio in Rath, Uttar Pradesh.

## Run locally

Use Node.js 24.x, the same major version specified for Vercel.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate `dist/`, then `npm run preview` to serve that build locally.

## Deploy on Vercel

Import the new Git repository in Vercel and leave the Root Directory at the repository root. [vercel.json](vercel.json) sets the Vite preset, installs from the lockfile, runs `npm run build`, and publishes `dist`. The project needs no environment variables. [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)

## Update studio details and images

Edit [src/studio.js](src/studio.js) to update the studio contact details, service menu or gallery entries. Keep the matching business metadata in [index.html](index.html) current. Both booking buttons prepare the same enquiry. WhatsApp opens a prefilled conversation, while Instagram copies the message for the visitor to paste into the studio's chat. If copying fails, visitors can copy the message from the form and open the chat or profile link. The site does not store enquiry details.

Update `appointmentTimes` in [src/studio.js](src/studio.js) after confirming studio hours. The listed times are preferences subject to studio availability.

Photos are stored in [public/images](public/images). Supply a 480-pixel-wide `-small.webp` image and a 960-pixel-wide `.webp` image with the same base name. The hero uses a 1440-pixel-wide full-size image. Update alt text, crop position and any custom image width in `src/studio.js`. The top navigation uses an optimized WebP copy of the supplied studio artwork.

The Instagram section displays the `instagramGallery` entries from `src/studio.js`. Tiles currently open the official profile. When adding an approved studio photo from a published Instagram post, add its image to `public/images`, reference it in an entry and include the post's URL as `postUrl`. Review the image notices in `src/App.jsx` when replacing sample photos with studio work.

## Sample photography

The sample photographs below come from [Pexels](https://www.pexels.com/license/).

| Asset | Photographer and source |
| --- | --- |
| Hero | [Fotographiya Wedding Photography](https://www.pexels.com/photo/elegant-indian-bride-in-traditional-pink-attire-29492667/) |
| About | [Bonaventure Fernandez](https://www.pexels.com/photo/bride-getting-her-makeup-done-for-the-wedding-17499712/) |
| Bridal makeup | [Fliqa India](https://www.pexels.com/photo/elegant-indian-bride-in-traditional-red-lehenga-33318108/) |
| Engagement makeup | [ShadiEvents](https://www.pexels.com/photo/elegant-indian-bride-in-pink-lehenga-33343586/) |
| Reception makeup | [Deepak Kumar](https://www.pexels.com/photo/photo-of-a-bride-in-traditional-clothing-jewelry-and-makeup-19879799/) |
| Party makeup | [Manish Jangid](https://www.pexels.com/photo/elegant-woman-in-traditional-attire-close-up-28943503/) |
| HD makeup | [Rohan Dewangan](https://www.pexels.com/photo/indian-bride-makeup-10954271/) |
| Airbrush makeup inspiration | [Cameraman Surojit](https://www.pexels.com/photo/portrait-of-a-woman-in-make-up-and-jewelry-24819165/) |
| Hairstyling | [Amol Nakve](https://www.pexels.com/photo/ornate-bridal-hairstyle-with-floral-adornment-36648211/) |
| Saree draping | [Sugandha Mahajan](https://www.pexels.com/photo/elegant-woman-in-traditional-indian-saree-29245588/) |
| Pre-bridal services and makeup artistry | [apertur 2.8](https://www.pexels.com/photo/elegant-indian-bride-getting-makeup-done-29516472/) |
| Beauty services | [Brother Squad](https://www.pexels.com/photo/elegant-indian-woman-in-traditional-jewelry-30417959/) |
| Lookbook bridal portrait | [Rahul Gurjar](https://www.pexels.com/photo/elegant-traditional-indian-bridal-portrait-35276609/) |

Playfair Display and DM Sans are self-hosted. Their licenses are in [public/fonts](public/fonts).
