// Everything that might change about the business lives here.
export const site = {
  name: 'MAD Web Design', // working name
  url: 'https://madwebdesign.dev',
  phoneDisplay: '(443) 513-6771',
  phone: '+14435136771',
  whatsapp: '14435136771', // digits only, country code first
  email: 'michael@madwebdesign.dev',
  analyticsId: 'G-ZS33BH8L48',
};

// English is served at /, the others under their own folder.
export const languages = [
  { code: 'en', label: 'English', short: 'EN', path: '/' },
  { code: 'pt', label: 'Português', short: 'PT', path: '/pt/' },
  { code: 'es', label: 'Español', short: 'ES', path: '/es/' },
];

export const trades = ['cleaning', 'food', 'yard', 'painting', 'salon'];

// The price list. Change a number here and it changes on every page, in every
// language, in the running total and in the WhatsApp message.
// Names and descriptions are in src/content under builder.items.
export const menu = {
  base: { price: 99 },
  monthly: [
    { key: 'pages', price: 30 },
    { key: 'booking', price: 30 },
    { key: 'google', price: 40 },
  ],
  once: [
    { key: 'brand', price: 300 },
    { key: 'ai', price: 250 },
  ],
};

export const work = [
  { key: 'forestry', name: 'TD Forestry', image: '/img/td-forestry.webp', url: 'https://tdforestry.netlify.app/' },
  { key: 'homeeco', name: 'Home Ecoprodutos', image: '/img/home-ecoprodutos.webp', url: 'https://madseventwo.wixsite.com/homeecoprodutos' },
];
