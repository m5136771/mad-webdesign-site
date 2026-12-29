export default {
  htmlLang: 'en-US',
  title: 'MAD Web Design | Websites for small businesses in Salisbury, MD',
  description: "See your finished website before you pay anything. Sites in English, Portuguese and Spanish for small businesses on Maryland's Lower Shore.",
  skip: 'Skip to content',
  languageNav: 'Language',
  whatsappShort: 'WhatsApp',

  hero: {
    title: 'See your website before you pay for it.',
    lead: "Websites for small businesses on Maryland's Lower Shore, from a fixed price list. Choose what you need, watch it come together, and we build your demo for free.",
    from: 'From {price} a month',
    fromNote: 'No setup cost. Every price is on this page.',
    nameLabel: 'Your business name',
    tradeLabel: 'What you do',
    cta: 'Get my free demo on WhatsApp',
    caption: 'This is a quick sample. Your demo has your own services, area and photos.',
  },
  trades: { cleaning: 'Cleaning', food: 'Food', yard: 'Yard work', painting: 'Painting', salon: 'Salon' },

  // What the sample phone shows. The phone has its own language switch.
  sample: {
    label: 'Sample website',
    defaultName: 'Your Business',
    services: 'Services',
    button: 'Message us',
    nav: ['Home', 'Services', 'Gallery', 'About'],
    book: 'Book a time',
    news: 'New photos this month',
    cleaning: { headline: 'Come home to a clean house.', list: ['House cleaning', 'Move-out cleaning', 'Offices'] },
    food: { headline: 'Made fresh. Ready when you are.', list: ['Lunch and dinner', 'Takeout', 'Catering'] },
    yard: { headline: 'A yard you want to be in.', list: ['Mowing', 'Mulch and beds', 'Leaf cleanup'] },
    painting: { headline: 'New color. Clean lines.', list: ['Interior', 'Exterior', 'Decks and trim'] },
    salon: { headline: 'Walk out feeling like you.', list: ['Cut and style', 'Color', 'Nails'] },
  },
  order: {
    message: "Hi Michael, I'd like a free demo website.",
    messageNamed: "Hi Michael, I'd like a free demo website for {name} ({trade}).",
    choices: 'My order:',
  },

  builder: {
    title: 'Build your site',
    baseTitle: 'Start with the website',
    monthlyTitle: 'Add monthly extras',
    onceTitle: 'Add one-time extras',
    perMonth: '/mo',
    once: 'one time',
    items: {
      base: ['Website', 'Everything below is included.'],
      pages: ['More pages', 'Up to five pages, such as services, gallery and about.'],
      booking: ['Online booking', 'Customers ask for a day and time right on the site.'],
      google: ['Google updates', 'New photos and a post on your Google listing every month.'],
      brand: ['Brand kit', 'A logo, colors and lettering to use everywhere.'],
      ai: ['AI setup and training', 'We set up AI tools for your business and teach you to use them.'],
    },
    included: [
      'One page, designed for phones first',
      'English, Portuguese and Spanish',
      'A WhatsApp button',
      'Your Google and Yelp listings claimed',
      'Hosting, and changes when you need them',
    ],
    orderTitle: 'Your order',
    monthlyTotal: 'Each month',
    onceTotal: 'One time',
    today: 'To pay today',
    note: "You pay only after you've seen your demo and said yes.",
    seeSample: 'See my site',
  },

  steps: {
    title: 'How it works',
    items: [
      ['Tell us about your business', 'Send your order on WhatsApp. Add photos of your work if you have them.'],
      ['We build your demo', 'You get a link to a finished site with your name and services. Open it on your phone and show your family.'],
      ['You decide', 'If you like it, it goes live at the price in your order. If you don\'t, you owe nothing.'],
    ],
  },

  work: {
    title: "Sites we've built",
    visit: 'Visit {name}',
    forestry: 'A consulting forester in Snow Hill, Maryland.',
    homeeco: 'Eco-friendly products from Belém, Brazil. The site is in Portuguese.',
  },

  about: {
    title: 'You talk to Michael',
    text: [
      "I'm Michael A. DiPaolo, in Salisbury. The name MAD is my initials, and that signature is mine.",
      'I speak English, Portuguese and Spanish, so we can talk in whichever is easiest for you.',
    ],
  },

  faq: {
    title: 'Before you ask',
    items: [
      ['How much does it cost?', 'The website is {price} a month with no setup cost. Extras are optional, and each one has its price in the list above. You pay nothing until you have seen your demo and said yes.'],
      ['I have Facebook and Instagram. Do I need a website?', "Keep them. They work well for people who already follow you. A website gives everyone else one place to find your services, your area and your number, even if they don't use Facebook."],
      ['I already have a website. Can you help?', 'Yes. We build a demo of a new version, and you compare the two.'],
      ['What do you need from me?', 'Your business name, what you do, where you work and how customers reach you. Photos of your work help a lot. We only publish them with your permission.'],
      ['Can you do more than the website?', 'Yes. Add a brand kit or AI setup and training to your order now, or ask for them later.'],
    ],
  },

  contact: {
    title: 'Rather not use WhatsApp?',
    lead: 'Call, email or leave your details here.',
    name: 'Your name',
    business: 'Business name',
    reach: 'Phone or email',
    message: 'Anything you want to tell us (optional)',
    send: 'Send my details',
    bot: 'Leave this empty',
  },

  thanks: {
    slug: 'thanks',
    title: 'We got your details',
    text: 'Michael will get back to you. If you want to talk sooner, send a message on WhatsApp.',
    cta: 'Message Michael on WhatsApp',
    home: 'Back to the home page',
  },

  privacy: {
    slug: 'privacy',
    title: 'Privacy',
    sections: [
      ['What we collect', 'If you fill in the contact form, we receive your name, your business name, your phone or email and your message. The business name you type into the sample at the top of the home page stays in your browser unless you choose to send it to us on WhatsApp.'],
      ['How we use it', 'We use it to answer you and to build your demo. We do not sell it.'],
      ['Services we rely on', 'Netlify hosts this site and stores form messages. Google Analytics counts visits and uses cookies to do it. If you message us on WhatsApp, WhatsApp handles that conversation under its own policy.'],
      ['Your choices', 'You can ask us to show you, correct or delete your information at any time. Write to {email}.'],
    ],
  },
  footer: { place: 'Salisbury, Maryland', privacy: 'Privacy' },
};
