# Gungun Makeover Studio

A responsive, single-page website for **Gungun Makeover Studio** in Rath, Uttar Pradesh. It presents the studio, its beauty and makeup services, a lookbook, Instagram links, location details, and appointment enquiry options.

The project is a static frontend: it does not require a database, API, authentication service, or server-side runtime. Visitors can send appointment enquiries through WhatsApp or Instagram, and Google Maps provides directions to the studio.

## Project at a glance

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Build tool | Vite 8 |
| Language | JavaScript, JSX, ES modules |
| Styling | Custom CSS |
| Icons | Lucide React and a custom WhatsApp SVG |
| Fonts | Self-hosted Playfair Display and DM Sans |
| Deployment | Vercel static hosting |
| External services | WhatsApp and Instagram |
| Node.js | 24.x |

## Features

- Sticky, responsive navigation with a mobile menu
- Hero, studio introduction, service, gallery, Instagram, contact, and footer sections
- Responsive images with small and full-size WebP variants
- Lazy-loaded below-the-fold images and eager loading for the hero
- Native gallery lightbox with close, backdrop, arrow, and focus behavior
- Appointment form that prepares the same enquiry for WhatsApp and Instagram
- Direct WhatsApp enquiry links for services and makeup training
- Google Maps directions
- Schema.org `BeautySalon` structured data
- Keyboard focus indicators, skip navigation, semantic markup, and reduced-motion support

## Tech stack and build

### React

React components are mounted once by [`src/main.jsx`](src/main.jsx). [`src/App.jsx`](src/App.jsx) composes the page from section components such as `Header`, `Hero`, `About`, `Services`, `Gallery`, `InstagramSection`, and `Contact`.

React state is used for:

- the mobile menu's open/closed state
- the active navigation section
- the selected gallery image
- the lightbox trigger
- the appointment form's validation and booking feedback

There is no client-side router or global state library. Navigation uses in-page hash anchors such as `#services` and `#gallery`.

### Vite

[`vite.config.js`](vite.config.js) enables Vite's React plugin. Vite serves ES modules and JSX during development, processes CSS, copies [`public/`](public/) assets unchanged, and creates the production `dist/` directory.

The entry chain is:

```text
index.html
  -> /src/main.jsx
    -> /src/App.jsx
      -> section components
      -> src/studio.js content and configuration
      -> src/ui.jsx reusable UI components
      -> src/styles.css
```

### Styling

[`src/styles.css`](src/styles.css) contains the complete design system and responsive rules:

- CSS custom properties define colors, fonts, and header height
- CSS Grid and Flexbox provide page layouts
- reusable button, shell, section, and eyebrow classes keep presentation consistent
- responsive breakpoints support desktop, tablet, and mobile layouts
- `prefers-reduced-motion` disables non-essential animation
- `:focus-visible` provides visible keyboard focus

### Fonts and icons

Playfair Display and DM Sans are self-hosted in [`public/fonts`](public/fonts). Their license files are stored alongside the fonts.

Lucide React provides interface icons. [`src/ui.jsx`](src/ui.jsx) provides a custom WhatsApp SVG and reusable brand, photo, WhatsApp, and Instagram components.

## Project structure

```text
.
├── public/
│   ├── fonts/                 # WOFF2 fonts and licenses
│   ├── images/                # WebP photography assets
│   ├── logo.svg               # Brand monogram
│   └── images/studio-mark.webp
├── src/
│   ├── App.jsx                # Page composition and sections
│   ├── AppointmentForm.jsx    # WhatsApp and Instagram appointment form
│   ├── main.jsx               # React entry point
│   ├── studio.js              # Studio data and helpers
│   ├── styles.css             # Design system and responsive CSS
│   └── ui.jsx                 # Reusable UI components
├── index.html                 # HTML shell and search metadata
├── vite.config.js             # Vite React configuration
├── vercel.json                # Vercel build configuration
├── package.json
└── package-lock.json
```

## Application workflow

### Page rendering

`index.html` provides the root element and loads `/src/main.jsx`. `main.jsx` imports the global stylesheet and mounts `App` using React DOM.

`App.jsx` renders the page sections in this order:

1. Sticky header
2. Hero
3. Studio service strip
4. About
5. Services
6. Lookbook gallery
7. Instagram
8. Philosophy quote
9. Appointment banner
10. Contact and appointment form
11. Footer
12. Floating WhatsApp action

### Navigation

Hash links scroll to named sections. The header listens for `hashchange`, updates the active navigation link, and closes the mobile menu after selection.

The interface includes:

- a skip link to `#main`
- `aria-expanded`, `aria-controls`, and `aria-label` states
- Escape-key menu dismissal and focus restoration
- a sticky-header scroll offset

### Gallery

The lookbook data comes from [`src/studio.js`](src/studio.js). Selecting a photo stores the original focus trigger and opens a native `<dialog>` with the selected image.

The lightbox supports:

- previous and next controls
- left and right arrow keys
- close-button and backdrop closing
- focus restoration after closing
- scroll locking while open

### Appointment workflow

The enquiry form collects:

- Required first name, last name, makeup service and preferred appointment time
- Optional event date and additional details

Both booking buttons validate the form and call `appointmentMessage()` in [`src/studio.js`](src/studio.js). The generated message uses DD-MM-YYYY for the event date. The native date picker uses the device's locale, with the formatted date shown below the input after selection.

- **WhatsApp** opens the studio's chat with the URL-encoded message and offers a direct link if the new tab is blocked.
- **Instagram** copies the message and opens the studio's direct-message link. Visitors paste the message and send it themselves. If copying fails, the form shows the full message with a copy button and a manual selection option. The direct-message and profile links remain available.

The time choices in `appointmentTimes` are enquiry preferences. Confirm the studio's hours and update the list as needed. The form preserves entered values during validation and handoff. The website does not store enquiry data.

## Content and configuration

Most business content is centralized in [`src/studio.js`](src/studio.js). Update this file for:

- studio name and telephone number
- WhatsApp, Instagram profile and Instagram DM URLs
- preferred appointment time choices
- Instagram handle
- street address
- Google Maps destination
- navigation labels and section IDs
- service names and descriptions
- image entries
- lookbook entries
- appointment message formatting

Keep matching metadata in [`index.html`](index.html), including the title, description, favicon, Open Graph fields, and Schema.org JSON-LD.

There are no environment variables or runtime secrets.

## Image workflow

Images are stored in [`public/images`](public/images). The `Photo` component in [`src/ui.jsx`](src/ui.jsx) creates responsive images with:

- a 480 px `-small.webp` source
- a full-size `.webp` source
- `srcSet` width descriptors
- caller-provided `sizes`
- descriptive alternative text
- configurable object position
- eager loading for the hero
- lazy loading for below-the-fold images

Use this shape for an image entry:

```js
{
  file: 'example',
  alt: 'Descriptive alternative text',
  position: '50% 40%',
  width: 960,
}
```

The corresponding files should be:

```text
public/images/example-small.webp
public/images/example.webp
```

Use approximately 1440 px width for the hero and set `width: 1440` in the hero image entry.

### Photo status

Several photos are sample Pexels images and are explicitly labeled as samples in the interface. Replace them with approved studio and client photography before public production use. Obtain permission for client and staff images and update notices as appropriate.

## Local development

### Prerequisites

- Node.js 24.x
- npm
- the existing `package-lock.json`

### Install and run

```sh
npm ci
npm run dev
```

Vite prints the local URL, commonly `http://localhost:5173`.

Use `npm ci` for a clean installation from the lockfile.

### Production build

```sh
npm run build
npm run preview
```

`npm run build` creates `dist/`. `npm run preview` serves that production build locally for testing.

## Deployment

[`vercel.json`](vercel.json) uses Vercel's Vite framework preset:

- install command: `npm ci --include=dev --include=optional`
- build command: `npm run build`
- output directory: `dist`

No environment variables or server configuration are required.

To deploy:

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Keep the root directory at the repository root.
4. Confirm Node.js 24.x is used.
5. Deploy.

For another static host, publish the contents of `dist/` and serve WebP, WOFF2, SVG, CSS, and JavaScript with the correct MIME types.

## Updating the website

### Studio contact details

Update `studio.phone`, `studio.telephone`, and `studio.whatsapp` in [`src/studio.js`](src/studio.js). The WhatsApp URL should use international format without spaces or a `+` prefix.

### Address and directions

Update `studio.address` and `mapAddress` in `src/studio.js`. Update the matching address in `index.html` JSON-LD.

### Services

Edit the `services` array in `src/studio.js`. Each entry needs a name, description, and image object.

### Navigation

Edit `navigation` in `src/studio.js`. Every navigation ID must match an element ID in `App.jsx`.

### Images

Add WebP files to `public/images`, add an image entry to `studio.js`, and reference it in the appropriate content array or component.

### SEO metadata

Update [`index.html`](index.html) for:

- page title
- meta description
- Open Graph title and description
- canonical/production URL, if one is added
- structured-data fields
- favicon or theme color

## Quality checklist

Before release, verify:

- mobile menu behavior and Escape dismissal
- every navigation ID and section link
- useful alternative text for every image
- sample-photo notices are removed or replaced where appropriate
- form labels and validation
- visible keyboard focus
- gallery close and focus restoration
- gallery arrow-key controls
- no horizontal overflow at narrow widths
- reduced-motion behavior
- correct WhatsApp number and messages
- correct Google Maps destination
- successful production build
- production output tested with `npm run preview`

## Troubleshooting

### `npm` or `node` is not found

Install Node.js 24.x, reopen the terminal, and confirm:

```sh
node --version
npm --version
```

### Dependencies do not install correctly

Restore them exactly from the lockfile:

```sh
npm ci
```

### A build or development server fails

Confirm Node.js 24 is active and dependencies were restored with `npm ci`. Run `npm run build` and inspect the first complete error.

### Images do not appear

Confirm that the file is in `public/images/`, the `file` value in `studio.js` excludes the `.webp` extension, and both size variants exist. For example, `public/images/hero.webp` is referenced as `/images/hero.webp`.

### WhatsApp does not open

Check that `studio.whatsapp` contains the complete `wa.me` URL and that the number uses international format without spaces or a `+` prefix.

## Sample photography

The sample photographs below come from [Pexels](https://www.pexels.com/license/). They are placeholders and should not be presented as real Gungun Makeover Studio portfolio work.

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

Playfair Display and DM Sans are self-hosted. License information is in [`public/fonts`](public/fonts).
