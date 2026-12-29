// Everything that might change about the business lives here.
export const site = {
  name: 'MAD Web Design', // working name
  url: 'https://madwebdesign.dev',
  phoneDisplay: '(443) 203-8147',
  phone: '+14432038147',
  whatsapp: '14432038147', // digits only, country code first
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

export const work = [
  { key: 'forestry', name: 'TD Forestry', image: '/img/td-forestry.webp', url: 'https://tdforestry.netlify.app/' },
  { key: 'homeeco', name: 'Home Ecoprodutos', image: '/img/home-ecoprodutos.webp', url: 'https://madseventwo.wixsite.com/homeecoprodutos' },
];
