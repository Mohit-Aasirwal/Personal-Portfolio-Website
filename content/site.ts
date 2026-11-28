// Every word on the site. Products are never named or described here.

export const me = {
  name: "Mohit Aasirwal",
  role: "Product engineer",
  location: "Indiranagar, Bangalore",
  photo: { src: "/mohit-2.jpg", width: 600, height: 720, alt: "Mohit Aasirwal" },
  resume: null as string | null, // set to "/resume.pdf" once the file is in public/
  email: "mohitaasirwal@gmail.com",
  github: "https://github.com/Mohit-Aasirwal",
  linkedin: "https://www.linkedin.com/in/mohit-aasirwal",
  headline: "I build products, ship them, own them, and help them grow.",
  intro:
    "For the past year I was a product engineer at Triplespeed, working across consumer subscription products that do eight figures a year. I shipped about 150 changes across four of them, from the landing page a visitor first sees to the payment data the company plans from.",
  status: "I'm looking for my next team.",
};

export const work = {
  where: "Triplespeed",
  when: "2025 to 2026",
  pieces: [
    {
      title: "The channels that sell",
      body: "People were leaving checkout and nothing brought them back. I built the follow-up: abandoned-cart and lifecycle email, an onboarding series, a two-step sale, a win-back offer for people who had cancelled, and blog pages that send readers to checkout. Then I carried the whole setup to the next product.",
      result: "Six figures collected from customers who came in this way.",
    },
    {
      title: "Referrals and creators, tracked from click to sale",
      body: "Affiliates and creators were sending us customers and we couldn't say who had earned what. I built the referral tracking for both partner programmes on one product, then per-link creator tracking on another, with retries so a failed call never slows down a payment.",
      result: "Every partner sale is credited to the person who brought it.",
    },
    {
      title: "Turning happy customers into public reviews",
      body: "The product had happy users and almost none of them said so in public. I built the review system alone: a rating prompt after a customer's first good result, star ratings in email, a path to a public review site for people who rated us well, and a private feedback path for those who didn't.",
      result:
        "Public rating went from 1.8 to 4.6. More than 10,000 customers rated us in the app and close to 9,000 went on to review us publicly.",
    },
    {
      title: "The front door",
      body: "I rebuilt the home page and main landing pages on the new brand, added a Spanish version of the buying flow for Latin American visitors, and made the pages load fast on phones.",
      result:
        "Thousands of visitors every day. More than 13,000 people have used the Spanish version.",
    },
    {
      title: "Knowing where the money comes from",
      body: "Ads were the biggest cost and nobody could say which ones paid off. I added channel tracking at checkout on three products and built the payment pipeline behind the revenue dashboards: subscriptions, invoices, renewals, and revenue by ad and by experiment.",
      result:
        "Channel-tagged revenue went from none to about three quarters. The growth team plans spend from these dashboards.",
    },
    {
      title: "Features people use every day",
      body: "Delivery tracking, so a customer always knows where their paperwork is. Search across the whole catalogue, with a way to request something we don't have yet. Bulk actions that turn a repeated task into one tap. A status tracker that follows each request until it is done.",
      result:
        "Delivery tracking: 23,000 people. Search: 21,000. Bulk actions: 7,000 in the first two months. Status tracker: 11,000.",
    },
  ],
};

export const side = {
  name: "Undertone",
  year: "2026",
  body: "Lyrics that live underneath your windows. I wanted to see the words to whatever was playing without opening another app, so I made my Linux desktop show them. It is open source.",
  url: "https://github.com/Mohit-Aasirwal/undertone",
  image: { src: "/undertone.jpg", width: 1600, height: 900, alt: "Undertone showing synced lyrics on a desktop" },
};

export const experience = [
  { when: "2025 to 2026", who: "Triplespeed", what: "Product engineer" },
  { when: "2025", who: "Atmos Protocol", what: "Full stack developer, trading app on Supra" },
  { when: "2024", who: "Agrivision4U", what: "Full stack developer" },
  { when: "2023", who: "XROS Fellowship", what: "One of 100 fellows chosen from 10,000 applicants" },
];
