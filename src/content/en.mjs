export default {
  htmlLang: 'en-US',
  title: 'MAD Web Design | Websites for small businesses in Salisbury, MD',
  description: "See your finished website before you pay anything. Websites in English, Portuguese and Spanish for small businesses on Maryland's Lower Shore.",
  skip: 'Skip to content',
  languageNav: 'Language',
  whatsappShort: 'WhatsApp',

  hero: {
    title: 'See your website before you pay for it.',
    lead: 'A website is a page about your business that anyone can open on their phone. We make it, keep it running and change it when you ask. You look at it first, and you only pay if you like it.',
    from: 'From {price} a month',
    fromNote: 'Nothing to pay up front. Every price is on this page.',
    nameLabel: 'Your business name',
    tradeLabel: 'What you do',
    cta: 'Send this on WhatsApp',
    caption: 'This is only an example. Yours will have your own work, your own photos and your own words.',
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
    message: "Hi Michael, I'd like to see a website for my business.",
    messageNamed: "Hi Michael, I'd like to see a website for {name} ({trade}).",
    choices: 'My order:',
  },

  builder: {
    title: 'Pick what you need',
    intro: 'We keep this page in plain words. If you want to know exactly how we do something, open “Technical details” next to it.',
    baseTitle: 'Start with the website',
    monthlyTitle: 'Add more, paid each month',
    onceTitle: 'Add more, paid once',
    perMonth: '/mo',
    once: 'one time',
    items: {
      base: ['Website', 'All of this comes with it:'],
      pages: ['More pages', 'Up to five pages. Room for more photos, each kind of work you do, or your story.'],
      booking: ['Let customers pick a time', 'They choose a day and hour on your website, and the request comes to you.'],
      google: ['Monthly Google update', 'Each month we add new photos and a short post where people find you on Google.'],
      brand: ['Logo and colors', 'A logo and matching colors for your website, truck, shirts and cards.'],
      ai: ['Help from AI', 'A computer helper that writes replies, estimates and posts for you to check. We set it up and show you how to use it.'],
    },
    included: [
      'Easy to read and use on a phone',
      'In English, Portuguese and Spanish',
      'A button so people can message you on WhatsApp',
      'Your business set up on Google and Yelp, so people nearby can find you',
      'We keep it running, and we change it when you ask',
    ],
    orderTitle: 'Your order',
    monthlyTotal: 'Each month',
    onceTotal: 'One time',
    today: 'To pay today',
    note: "Sending this costs nothing. You pay only after you've seen your website and said yes.",
    seeSample: 'See my site',
  },

  steps: {
    title: 'What happens next',
    items: [
      ['You tell us what you do', 'Send your order on WhatsApp, or call. We ask a few questions. If you have photos of your work, send those too.'],
      ['We make your website', 'We send you a message with a link. Tap it, and your website opens on your phone. Show it to your family.'],
      ['You decide', "If you like it, say yes. Then everyone can see it, and you start paying. If you don't like it, you owe nothing."],
    ],
  },

  // The only place for trade words. Everything else on the page stays plain,
  // and a test checks that it does.
  tech: {
    label: 'Technical details',
    base: [
      ['The page', 'HTML, CSS and a small amount of JavaScript, with no page builder and no plugins. We lay it out for a 320-pixel screen first and widen it from there. Photos are compressed to WebP so the page opens on a weak signal.'],
      ['Languages', 'Each language is a separate page with its own address, connected with hreflang tags so Google can show people the right one. We don\'t use an automatic translation widget.'],
      ['WhatsApp', 'A wa.me link with the first message already filled in. It opens the app on a phone and WhatsApp Web on a computer.'],
      ['Google and Yelp', 'We claim and verify your Google Business Profile and your Yelp page with you. On Google, you stay the primary owner and we are added as a manager. The site carries LocalBusiness structured data that matches your listings.'],
      ['Keeping it running', 'The site is static files on a content delivery network, with an HTTPS certificate that renews itself. There is no database or admin login to break into. Every change is saved in Git, so we can undo it.'],
    ],
    pages: 'Each page gets its own address, title and description for search engines, and goes in the sitemap we submit to Google Search Console.',
    booking: 'This is a request form or a scheduling tool connected to your calendar, depending on how you work. With the calendar connected, the same hour can\'t be booked twice.',
    google: 'We post through your Google Business Profile. Each month we also check that your hours, categories and service area are still right.',
    brand: 'You get the logo as vector files (SVG and PDF) and as PNG, the colors as hex, RGB and CMYK values, and fonts licensed for business use.',
    ai: 'We set up an assistant such as Claude or ChatGPT with your services, prices and way of speaking, and write the prompts for the jobs you repeat. Nothing goes to a customer until you have read it.',
    steps: [
      'We ask about your services, area, hours and the questions customers ask most. The answers set the order of the page and the search terms it is written for.',
      'Your preview sits at an unlisted address marked noindex, so it stays out of Google until you approve it. We test it at iPhone and Android sizes, and check contrast and keyboard use against WCAG 2.2 AA.',
      'We point your domain at the site through DNS, turn on HTTPS, submit the sitemap to Google Search Console, and test every form and button on the live site.',
    ],
    about: 'This site has no page builder, template or framework. It is HTML, CSS and one small script, built into static pages in three languages by a short Node.js program. Automatic tests check the links, the prices and the translations.',
  },

  work: {
    title: "Websites we've made",
    visit: 'Visit {name}',
    forestry: 'A forester in Snow Hill, Maryland, who helps people look after their land.',
    homeeco: 'Everyday products that are kinder to the earth, from Belém, Brazil. This website is in Portuguese.',
  },

  about: {
    title: 'You talk to Michael',
    text: [
      "I'm Michael A. DiPaolo, in Salisbury. The name MAD is my initials, and that signature is mine.",
      "You don't need to know any of the technical words. That's what I'm here for.",
      'I speak English, Portuguese and Spanish, so we can talk in whichever is easiest for you.',
    ],
  },

  faq: {
    title: 'Before you ask',
    items: [
      ['How much does it cost?', 'The website is {price} a month, with nothing to pay up front. You can add more from the list above, and every price is shown there. You pay nothing until you have seen your website and said yes.'],
      ['Do I need to know about computers?', 'No. If you can send a message on your phone, you can do this. We take care of the rest.'],
      ['I have Facebook and Instagram. Do I need a website?', "Keep them. They work well for people who already follow you. A website is for everyone else. It is one place that shows what you do, where you work and how to call you, even to people who don't use Facebook."],
      ['I already have a website. Can you help?', 'Yes. We make a new one for you to look at, and you choose the one you like better.'],
      ['What do you need from me?', 'Your business name, what you do, where you work and how customers reach you. Photos of your work help a lot. We only show them if you say we can.'],
    ],
  },

  contact: {
    title: 'Rather not use WhatsApp?',
    lead: 'Call, email or leave your name and number here.',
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
      ['What we collect', 'If you fill in the contact form, we receive your name, your business name, your phone or email and your message. The business name you type into the example on the home page stays in your browser unless you choose to send it to us on WhatsApp.'],
      ['How we use it', 'We use it to answer you and to make your website. We do not sell it.'],
      ['Services we rely on', 'Netlify hosts this site and stores form messages. Google Analytics counts visits and uses cookies to do it. If you message us on WhatsApp, WhatsApp handles that conversation under its own policy.'],
      ['Your choices', 'You can ask us to show you, correct or delete your information at any time. Write to {email}.'],
    ],
  },
  footer: { place: 'Salisbury, Maryland', privacy: 'Privacy' },
};
