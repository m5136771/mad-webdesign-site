# MAD Web Design

The site at [madwebdesign.dev](https://madwebdesign.dev), in English (`/`), Portuguese (`/pt/`) and Spanish (`/es/`).

Plain HTML, CSS and a little JavaScript. There is nothing to install.

- `npm start` builds the site and opens it at http://localhost:3000
- `npm test` builds it and checks the translations, links and form

## Where things are

| To change | Edit |
| --- | --- |
| Business name, phone, WhatsApp, email, past work | `src/config.mjs` |
| Any wording | `src/content/en.mjs`, `pt.mjs`, `es.mjs` (change all three) |
| Page structure | `src/template.mjs` |
| Look | `src/styles.css` |
| Pictures in the sample phone | `src/art.mjs` |

Netlify publishes `main` to the live site. Contact form messages arrive in Netlify under the form named `contact`.
