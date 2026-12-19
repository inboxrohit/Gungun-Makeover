# Gungun Makeover Studio

A responsive, single-page website for **Gungun Makeover Studio** in Rath, Uttar Pradesh. It presents the studio, its beauty and makeup services, a lookbook, Instagram links, location details, and appointment enquiry options.

The project is a static frontend: it does not require a database, API, authentication service, or server-side runtime. Appointment and general enquiries are sent to WhatsApp, while the Google Maps directions link is generated from the studio address.

## Project at a glance

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Build tool | Vite 8 |
| Language | JavaScript (ES modules and JSX) |
| Styling | Custom CSS; no UI framework |
| Icons | Lucide React |
| Fonts | Self-hosted Playfair Display and DM Sans |
| Deployment | Vercel static hosting |
| External contact | WhatsApp and Instagram |
| Node.js | 24.x (defined in `package.json`) |

## Features

- Sticky, responsive navigation with mobile menu behavior
- Hero, studio introduction, service menu, lookbook, Instagram, contact, and footer sections
- Desktop and mobile layouts with breakpoint-specific presentation
- Responsive images using `<picture>`-style `srcSet` behavior in a reusable React component
- Lazy-loaded below-the-fold images and eager loading for the hero
- Gallery with native modal/lightbox behavior, keyboard navigation, close control, and focus restoration
- Appointment form that builds a prefilled WhatsApp message
- Direct WhatsApp enquiry links for individual services and the makeup academy
- Google Maps directions link
- Basic search-engine metadata and a Schema.org `BeautySalon` structured-data block
- Keyboard focus indicators, skip navigation, semantic sections, labels, and reduced-motion support

## Tech stack and build

### React

React components are mounted once by [`src/main.jsx`](src/main.jsx). [`src/App.jsx`](src/App.jsx) composes the complete page from section-level functions such as `Header`, `Hero`, `About`, `Services`, `Gallery`, `InstagramSection`, and `Contact`.

React state is used only where it is needed in the browser:

- the mobile menu's open/closed state
- the active navigation section
- the selected gallery image
- the lightbox trigger and keyboard navigation
- the appointment form's fallback WhatsApp status

There is no client-side router or global state library. Page navigation uses in-page hash anchors such as `#services` and `#gallery`.

### Vite

[`vite.config.js`](vite.config.js) enables Vite's React plugin. Vite:

1. serves the ES-module application during development;
2. transpiles JSX and modern JavaScript;
3. processes CSS imports;
4. copies `public/` assets without renaming them;
5. bundles the app and emits the production-ready `dist/` directory during a build.

The entry chain is:

```text
index.html
  -> /src/main.jsx
    -> /src/App.jsx
      -> section components
      -> src/studio.js content/data
      -> src/ui.jsx reusable UI components
      -> src/styles.css
```

### Styling

[`src/styles.css`](src/styles.css) contains the complete design system and all responsive rules:

- CSS custom properties define colors, fonts, and header height
- the Playfair Display and DM Sans files are loaded with `@font-face`
- reusable `.button`, `.shell`, `.section-space`, and `.eyebrow` classes keep common presentation consistent
- responsive layouts use CSS Grid and Flexbox
- breakpoints cover desktop, tablet, mobile, and small-mobile widths
- `prefers-reduced-motion` disables non-essential animation
- `:focus-visible` provides visible keyboard focus

### Icons and fonts

Lucide provides interface icons. `ui.jsx` also includes a small custom WhatsApp SVG rather than relying on an external icon asset.

The self-hosted fonts live in [`public/fonts`](public/fonts). Their license notices are stored alongside the font files.

## Project structure

```text
.
├── public/
│   ├── fonts/                 # Self-hosted WOFF2 fonts and licenses
│   ├── images/                # Studio and sample photography assets
│   ├── logo.svg               # Brand monogram
│   └── images/studio-mark.webp
├── src/
│   ├── App.jsx                # Page composition and section components
│   ├── AppointmentForm.jsx    # WhatsApp appointment enquiry form
│   ├── main.jsx               # React DOM entry point
│   ├── studio.js              # Studio data, services, image entries, and WhatsApp helpers
│   ├── styles.css             # Design system and responsive CSS
│   └── ui.jsx                 # Brand, photo, WhatsApp, and Instagram components
├── index.html                 # HTML shell, metadata, favicon, and Schema.org JSON-LD
├── vite.config.js             # Vite React configuration
├── vercel.json                # Vercel build and deployment configuration
├── package.json
└── package-lock.json
```

## Application workflow

### Page rendering

`index.html` provides a root element and loads `/src/main.jsx`. `main.jsx` imports the global stylesheet and mounts `App` into that root using React DOM. `App.jsx` renders the page sections in this order:

1. sticky header
2. hero
3. studio strip
4. about
5. services
6. lookbook/gallery
7. Instagram
8. philosophy quote
9. appointment banner
10. contact and appointment form
11. footer
12. floating WhatsApp action

### Navigation

Hash links scroll to named sections. The header listens for `hashchange`, updates the active navigation link, and closes the mobile menu after selection.

The page also includes:

- a skip link to `#main`;
- `aria-expanded`, `aria-controls`, and `aria-label` states on the mobile menu;
- Escape-key handling that closes the menu and returns focus to the menu button;
- a sticky header offset for smooth scrolling.

### Gallery

The lookbook data is imported from `src/studio.js`. Clicking a photo stores the focus trigger and opens a native `<dialog>` with the selected photo. Arrow keys move between entries. Clicking the backdrop or close button closes it. The dialog's `close` event restores focus to the originating image button.

### Appointment workflow

The enquiry form collects:

- required name
- required service
- optional event date
- optional additional details

On submission, [`AppointmentForm.jsx`](src/AppointmentForm.jsx):

1. prevents the browser's normal form submission;
2. trims text fields;
3. applies custom validity when the name is empty;
4. passes the values to `appointmentMessage()` in `studio.js`;
5. URL-encodes the resulting message;
6. opens the studio's `wa.me` URL in a new tab;
7. shows a fallback link if the browser did not open WhatsApp automatically.

The browser opens WhatsApp; the site does not submit or retain enquiry data. Individual WhatsApp links can also include a service-specific prefilled message.

## Content and configuration

Most business content and configuration is centralized in [`src/studio.js`](src/studio.js).

Update this file for:

- studio name and telephone number
- WhatsApp phone number
- Instagram profile URL and handle
- street address
- Google Maps destination
- navigation labels and section IDs
- service names and descriptions
- service images
- lookbook entries
- Instagram tiles
- prefilled appointment message formatting

Keep matching details in [`index.html`](index.html), including the page title, description, favicon, Open Graph metadata, and Schema.org JSON-LD.

There are no environment variables or runtime secrets. Do not place private API credentials in this repository.

## Image workflow

Images are served from [`public/images`](public/images). The reusable `Photo` component in [`src/ui.jsx`](src/ui.jsx) creates a responsive image with:

- a 480 px `-small.webp` source;
- a full-size `.webp` source;
- a `srcSet` width descriptor;
- a `sizes` hint supplied by the caller;
- the configured `alt` text and object-position;
- eager loading and high fetch priority for the hero;
- lazy loading and asynchronous decoding for below-the-fold images.

When adding an image entry, use this shape:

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
public/images/example-small.webp  // approximately 480 px wide
public/images/example.webp        // approximately 960 px wide
```

Use an approximately 1440 px-wide WebP for the hero and add `width: 1440` to its image entry. Keep meaningful `alt` text and always review whether a portrait needs a custom `position` value.

### Photo status

Several photos are currently sample photographs, and the source explicitly labels them in the lookbook and Instagram sections. Replace them with approved studio and client photography before public production use. Obtain permission for client and staff images and update every visible photo notice and metadata field as appropriate.

## Local development

### Prerequisites

- Node.js 24.x
- npm, paired with the existing `package-lock.json`

Node.js 24 is specified by `package.json` and is the intended runtime for local builds and Vercel.

### Install and run

```sh
npm ci
npm run dev
```

Vite prints the local URL in the terminal, commonly `http://localhost:5173`.

For the fastest clean setup, use `npm ci` rather than `npm install`; it restores the exact dependency graph recorded in `package-lock.json`.

### Production build

```sh
npm run build
```

The command creates `dist/`. The output is a deployable set of static files and may be tested locally with:

```sh
npm run preview
```

Vite Preview serves the production build for local validation. It is intended for testing the build, not for production hosting.

## Deployment

[`vercel.json`](vercel.json) uses Vercel's Vite framework preset:

- install command: `npm ci --include=dev --include=optional`
- build command: `npm run build`
- output directory: `dist`

No environment variables or server configuration are required.

### Deploy through Vercel

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Keep the root directory at the repository root.
4. Confirm Node.js 24.x is used.
5. Deploy.

Vercel automatically builds and publishes the `dist/` output for subsequent Git deployments.

### Static hosting checklist

For a host other than Vercel:

- run `npm ci` and `npm run build`;
- publish the contents of `dist/`;
- serve `/` as the application entry;
- ensure WebP, WOFF2, SVG, and JavaScript MIME types are supported;
- serve over HTTPS so external WhatsApp and Maps links work normally.

## Updating the website

### Common maintenance tasks

**Studio phone or WhatsApp number**

Update `studio.phone`, `studio.telephone`, and `studio.whatsapp` in `src/studio.js`. Use a country-code-only number in `studio.whatsapp`; the format used here is `https://wa.me/917398469764`.

**Address or directions**

Update `studio.address` and the `mapAddress` value in `src/studio.js`. Also update the matching address in `index.html` JSON-LD.

**Services**

Add or edit entries in the `services` array in `src/studio.js`. Each entry needs a name, description, and image object.

**Navigation**

Update `navigation` in `src/studio.js`. Every navigation ID must match an element ID in `App.jsx`.

**Images**

Add the WebP files to `public/images`, add an image entry to `studio.js`, and reference it from the relevant content array or component.

**SEO metadata**

Update [`index.html`](index.html) for:

- page title
- meta description
- Open Graph title and description
- canonical/production URL, if one is added
- structured-data fields
- favicon or theme color

## Accessibility and quality checklist

Before a release, verify:

- the mobile menu opens, closes, and supports Escape;
- every section link has a matching section ID;
- every image has useful alternative text;
- sample-photo notices are replaced or removed when approved photos are used;
- form fields use labels and validation;
- keyboard focus is visible;
- the gallery closes and restores focus correctly;
- arrow-key gallery controls work;
- the layout has no horizontal overflow at narrow widths;
- `prefers-reduced-motion` leaves the interface usable;
- WhatsApp links open the intended phone number and prefilled message;
- Google Maps opens the correct Rath, Uttar Pradesh destination;
- the production build succeeds;
- local build output is smoke-tested with `npm run preview`.

## Troubleshooting

### `npm` or `node` is not found

Install Node.js 24.x using your preferred version manager or installer, reopen the terminal, and confirm:

```sh
node --version
npm --version
```

### Dependencies do not install correctly

Restore dependencies exactly from the lockfile:

```sh
npm ci
```

### A build or dev server fails

Confirm that the Node.js major version is 24 and that dependencies were installed with the lockfile. Run `npm run build` for a full compilation check and inspect the first complete error; Vite may stop on one root cause that appears multiple times.

### Images do not appear

Confirm that the file is in `public/images/`, the `file` value in `studio.js` excludes the `.webp` extension, and both the full and small variants have been created. Files under `public/` are served from the site root; for example, `public/images/hero.webp` is referenced as `/images/hero.webp`.

### WhatsApp does not open

Check that `studio.whatsapp` contains the complete `wa.me` URL and that the phone number is in international format without spaces or a `+` prefix. Confirm the browser has not blocked a popup by testing the direct fallback link in the appointment form.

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
