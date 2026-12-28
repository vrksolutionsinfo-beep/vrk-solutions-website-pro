# VRK Solutions

A static Astro and TypeScript site with 14 indexable pages and a custom error page. There is no database, authentication service, analytics script or form backend.

## Run and deploy

Use Node 24 and npm. Install the locked dependencies with `npm ci`. Run `npm run dev` during development, or run the production checks and serve the build with the following commands.

```sh
npm run check
npm run build
npm start
```

The production server listens on port 3000 by default. Set `PORT` to override it. A deployment using Node only needs `server.mjs` and the built `dist/` directory. Put the server behind HTTPS with a reverse proxy or managed host. Keep the package lockfile with the source when rebuilding.

For static hosting, publish the contents of `dist/` with clean URLs enabled. Map `/` to `index.html`, map paths such as `/services/web-development` to the corresponding HTML files, and serve `404.html` with status 404 on misses. Do not enable a single-page fallback. Hosts supporting the Netlify-style `_headers` file can apply the included security and cache rules. On other hosts, configure equivalent headers. Avoid HTML or JavaScript rewriting after build because Astro includes content security policy hashes.

## Configuration and content

- Change the public origin, phone, email, location and brand text in `src/data/brand.ts`. The canonical origin is assumed to be https://vrksolutions.in. Rebuild after changes and update the domain on `public/share.jpg` when changing domains.
- Service content and route slugs live in `src/data/services.ts`. Other reusable content lives in `src/data/content.ts`.
- Static routes are in `src/pages/`. Shared navigation, metadata, structured data and footer live in `src/components/Layout.astro`. Global styles and the orange and white design tokens are in `src/styles/main.css`. The navigation, hero, sections and forms use separate stylesheets in that directory.
- The custom brand artwork is in `public/brand/`. Use the charcoal wordmark on white backgrounds. The illustrations and generated developer photograph are illustrative. Interface examples represent possible features. No customer data or past projects are shown.
- The project-local UI UX Pro Max skill in `.agents/skills/ui-ux-pro-max/` comes from nextlevelbuilder/ui-ux-pro-max-skill revision 96cb393334889490f551333ebbc0257852df712e. Run its search tool from that directory with Python 3. The skill is excluded from the public build.
- Fonts and icons are bundled locally. Their licence notices are in `public/licenses/`.

## Enquiries

The planner and contact form validate input, create a review in the browser, and generate a URL-encoded WhatsApp link. Opening the link shares the draft with WhatsApp. The visitor still needs to send it. No entered information is sent to this site's server by either form. WhatsApp integration does not require a token or API key.

The privacy and terms text describes this implementation. Check the actual hosting and messaging practices, service offerings and legal text with the business before launch. Verify that the company controls the canonical domain and contact accounts.

## Verification

With the production server running, use `npm test` in a second terminal. It uses Playwright with the system Chromium executable at `/usr/bin/chromium` or the path in `CHROME_PATH`. It checks all routes and the error page, seven viewport widths, selected WCAG checks with axe, navigation and both form flows. It inspects contact links without sending messages. Run `node tests/capture.mjs /contact` for responsive screenshots of a route. Run `node tests/review.mjs` to capture all routes on desktop and mobile.

For a local mobile Lighthouse report, run the following with the path to your Chromium binary.

```sh
CHROME_PATH=/usr/bin/chromium npx lighthouse http://localhost:3000/ --chrome-flags="--headless --no-sandbox" --output=html --output-path=./lighthouse.html
```

Use an isolated browser environment for these checks. Lab results depend on the host. Real-user experience requires field measurement after launch.
