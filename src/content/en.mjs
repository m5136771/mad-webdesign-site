export default {
  htmlLang: 'en-US',
  title: 'MAD Web Design | Websites for small businesses in Salisbury, MD',
  description: "See your finished website before you pay anything. Sites in English, Portuguese and Spanish for small businesses on Maryland's Lower Shore.",
  skip: 'Skip to content',
  languageNav: 'Language',
  whatsappShort: 'WhatsApp',

  hero: {
    title: 'See your website before you pay for it.',
    lead: "We build websites for small businesses on Maryland's Lower Shore. Type your business name for a quick sample, then ask us for the real one.",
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
    cleaning: { headline: 'Come home to a clean house.', list: ['House cleaning', 'Move-out cleaning', 'Offices'] },
    food: { headline: 'Made fresh. Ready when you are.', list: ['Lunch and dinner', 'Takeout', 'Catering'] },
    yard: { headline: 'A yard you want to be in.', list: ['Mowing', 'Mulch and beds', 'Leaf cleanup'] },
    painting: { headline: 'New color. Clean lines.', list: ['Interior', 'Exterior', 'Decks and trim'] },
    salon: { headline: 'Walk out feeling like you.', list: ['Cut and style', 'Color', 'Nails'] },
  },
  whatsappMessage: "Hi Michael, I'd like a free demo website.",
  whatsappMessageNamed: "Hi Michael, I'd like a free demo website for {name} ({trade}).",

  included: {
    title: 'What every site comes with',
    items: [
      ['Made for phones first', 'Your customers look you up on their phones, so that is the screen we design first.'],
      ['Three languages', 'Visitors switch between English, Portuguese and Spanish with one tap.'],
      ['A WhatsApp button', 'People message you straight from the page, without saving your number first.'],
      ['Google and Yelp', 'We claim your listings with you and link them to your new site.'],
      ['Changes when you need them', 'New hours, a new service, a new photo. Send a message and we update the site.'],
    ],
  },

  steps: {
    title: 'How it works',
    items: [
      ['Tell us about your business', 'A short chat on WhatsApp is enough. Send photos of your work if you have them.'],
      ['We build your demo', 'You get a link to a finished site with your name and services. Open it on your phone and show your family.'],
      ['You decide', 'If you like it, it goes live for one monthly fee with no setup cost. If you don\'t, you owe nothing.'],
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
      ['How much does it cost?', 'One monthly fee and no setup cost. You get the exact price with your demo, before you decide anything.'],
      ['I have Facebook and Instagram. Do I need a website?', "Keep them. They work well for people who already follow you. A website gives everyone else one place to find your services, your area and your number, even if they don't use Facebook."],
      ['I already have a website. Can you help?', 'Yes. We build a demo of a new version, and you compare the two.'],
      ['What do you need from me?', 'Your business name, what you do, where you work and how customers reach you. Photos of your work help a lot. We only publish them with your permission.'],
      ['Can you do more than the website?', 'Yes, later on. We can put together a brand kit with your logo and colors, or set up AI tools for your business and train you to use them.'],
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
