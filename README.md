# Camypau Web Tools

A bilingual (English/Russian) commercial portfolio for three browser-based web tools.

**Production URL:** https://camypau633.github.io/

## Stack

- Semantic HTML5
- CSS3 with responsive layouts and system font stacks
- Vanilla JavaScript (ES6+)
- GitHub Pages static hosting
- Browser localStorage for the language preference

There are no frameworks, build tools, package dependencies, external stylesheets, icon libraries, stock images, or runtime services.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, project previews, capabilities, and brief builder |
| `styles.css` | Responsive visual system and CSS-only spec previews |
| `app.js` | EN/RU content, language persistence, brief generation, and contact links |
| `README.md` | Project documentation |

## Featured demos

1. **Northstar Growth — B2B ROI & Retainer Estimator**  
   https://camypau633.github.io/roi-estimator-demo/

2. **Gridline Solar — Residential Solar & Battery Configurator**  
   https://camypau633.github.io/solar-configurator-demo/

3. **Northline Supply — Google Sheets E-Commerce & Order Builder**  
   https://camypau633.github.io/sheets-e/

The project cards link directly to the supplied demo URLs. The numeric readouts in the spec headers are illustrative interface previews, not live data pulled from the demo applications.

## Contact configuration

At the top of `app.js`, set the destinations you actively use:

```js
const TELEGRAM_HANDLE = "your_public_username";
const WHATSAPP_NUMBER = "491234567890";
const CONTACT_EMAIL = "hello@example.com";
const LAVA_TOP_URL = "https://your-lava-payment-or-profile-url.example";
```

- Telegram accepts a username (with or without `@`) or a `https://t.me/username` URL.
- WhatsApp expects an international phone number. Formatting characters are removed automatically.
- Email opens the visitor's default mail application with a generated subject and project brief.
- Lava is shown as a direct external link. It does not receive or process the brief automatically.

Leave any value as an empty string to hide that channel. No contact details are fabricated or sent to a third party by this site.

## Quick Project Scope Builder

The builder collects a tool type, desired interface language, and a short project note. It creates a plain-text brief in the currently selected site language. The visitor can copy the brief or open one of the configured contact channels.

The builder does not submit a form, store the note, or transmit data in the background. The note remains in the current page until the visitor leaves or clears it. Switching EN/RU does not reset form values.

## Local preview

Open `index.html` directly in a modern browser. No install or build step is required. Clipboard access uses the Clipboard API on secure contexts and falls back to the browser's copy command where available.

## Deploy to GitHub Pages

This is a user-site repository named `camypau633.github.io`. Publish the repository root from the `main` branch:

1. Open **Settings → Pages** in the repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Keep the workflow at `.github/workflows/deploy-pages.yml` enabled.
4. Push changes to `main` or run **Deploy portfolio to GitHub Pages** manually from the Actions tab.
5. Open https://camypau633.github.io/ after the deployment job succeeds.

The workflow publishes the repository root as a static Pages artifact. No secrets, environment variables, or build command are required.

## Maintenance notes

- Keep all four files in the repository root.
- Project URLs are authored in `index.html`.
- EN/RU strings and contact settings are maintained in `app.js`.
- The CSS-only project readouts are presentation examples. Update their text in `index.html` if the corresponding demo UI or sample values change.
