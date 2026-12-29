# MAD Web Design

The site at [madwebdesign.dev](https://madwebdesign.dev), in English (`/`), Portuguese (`/pt/`) and Spanish (`/es/`).

Plain HTML, CSS and a little JavaScript. There is nothing to install.

- `npm start` builds the site and opens it at http://localhost:3000
- `npm test` builds it and checks the translations, links and form

## Where things are

| To change | Edit |
| --- | --- |
| Business name, phone, WhatsApp, email, past work | `src/config.mjs` |
| Prices and which extras are offered | `menu` in `src/config.mjs` |
| Any wording | `src/content/en.mjs`, `pt.mjs`, `es.mjs` (change all three). Trade words go only in the `tech` part |
| Page structure | `src/template.mjs` |
| Look | `src/styles.css` |
| The five sample designs in the phone | `src/art.mjs` and the "Sample phone" part of `src/styles.css` |

Netlify publishes `main` to the live site. Contact form messages arrive in Netlify under the form named `contact`.
