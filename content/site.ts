// Every word on the site. Products are never named or described here.

export const me = {
  name: "Mohit Aasirwal",
  role: "Product engineer",
  location: "Indiranagar, Bangalore",
  photo: { src: "/mohit-2.jpg", dither: "/mohit-2-dither.png", width: 600, height: 720, alt: "Mohit Aasirwal" },
  resume: "https://drive.google.com/file/d/1qJU50IJRIt3lOpxhCjSifWPZ0nczmPr9/view", // public copy on Google Drive, with products unnamed
  email: "mohitaasirwal@gmail.com",
  github: "https://github.com/Mohit-Aasirwal",
  linkedin: "https://www.linkedin.com/in/mohit-aasirwal",
  headline: "I build the parts of your product that make money.",
  intro:
    "I'm Mohit, a product engineer. Last year I worked on consumer subscription products that make eight figures in US dollars a year. What I built brought in six figures of that on its own, kept one in five cancelling customers, and took a public rating from 1.8 to 4.6 out of 5.",
  status: "I'm looking for my next team, and I can start now.",
  cta: "Talk to me",
};

export const numbers = [
  { value: "Six figures", label: "in US dollars, collected from customers who came in through channels I built" },
  { value: "5,000+", label: "paying subscribers through those channels" },
  { value: "1 in 5", label: "customers who started to cancel stayed, after the save flow I built" },
  { value: "1.8 → 4.6", label: "out of 5, the public review rating before and after my review system" },
];

export const value = [
  {
    title: "More money from the visitors you already paid for",
    body: "Most products lose people at checkout and never speak to them again. I build what brings them back: follow-up email, timed offers, a win-back for people who cancelled, and landing pages that load fast and read well in the buyer's own language.",
    result: "Six figures (USD) collected, 5,000+ paying subscribers, and a Spanish-speaking market opened on the same ad spend.",
  },
  {
    title: "Clear answers about what is working",
    body: "I connect checkout to the revenue dashboard, so a team can see which ad, channel or experiment each paying customer came from and stop funding the ones that don't pay.",
    result: "The share of revenue traceable to its source went from 0% to about 75%.",
  },
  {
    title: "Customers who stay, and say so",
    body: "I build the things that make a product feel looked after: updates people don't have to ask for, search that finds what they need, a fair offer when they try to leave, and a nudge to review us when they're happy.",
    result: "One in five customers who started to cancel stayed. Rating up from 1.8 to 4.6 out of 5. Features used by tens of thousands of people.",
  },
];

export const plan = [
  {
    when: "First two weeks",
    title: "Find the leaks",
    body: "I read your funnel, checkout and cancellation data, then come back with where money is being lost and what each fix is worth.",
  },
  {
    when: "First month",
    title: "Ship the fixes that pay for themselves",
    body: "Checkout recovery, a cancel-save flow and source tracking can be live within weeks, because I have built them before.",
  },
  {
    when: "After that",
    title: "Own a number",
    body: "Give me conversion, retention or revenue per visitor. I work across design, backend, email and data to move it, and I report on it in plain numbers.",
  },
];

export const work = {
  where: "Triplespeed",
  when: "2025 to 2026",
  summary: "About 150 features and fixes shipped across four products in one year, over 1,000 commits. These are the ones behind the numbers above.",
  pieces: [
    {
      title: "The channels that sell",
      body: "People were leaving checkout and nothing brought them back. I built the follow-up: abandoned-cart and lifecycle email, an onboarding series, a two-step sale, a win-back offer for people who had cancelled, and blog pages that send readers to checkout. Then I carried the whole setup to the next product.",
      result: "Six figures (USD) collected from customers who came in this way.",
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
        "Public rating went from 1.8 to 4.6 out of 5. More than 10,000 customers rated us in the app and close to 9,000 went on to review us publicly.",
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
        "The share of revenue tagged with its channel went from 0% to about 75%. The growth team plans spend from these dashboards.",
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

type Job = { when: string; who: string; what: string; url?: string; preview?: string; caption?: string };

export const experience: Job[] = [
  { when: "2025 to 2026", who: "Triplespeed", what: "Product engineer", url: "https://www.triplespeed.com/", preview: "/previews/triplespeed.jpg", caption: "triplespeed.com" },
  { when: "2025", who: "Atmos Protocol", what: "Full stack developer, trading app on Supra", url: "https://atmos.ag/", preview: "/previews/atmos.jpg", caption: "atmos.ag" },
  { when: "2024", who: "Agrivision4U", what: "Full stack developer" },
  {
    when: "2023",
    who: "XROS Fellowship",
    what: "One of 100 fellows chosen from 10,000 applicants",
    url: "https://about.fb.com/news/2022/11/accelerating-indias-contribution-in-extended-reality-technologies/",
    preview: "/previews/xros.jpg",
    caption: "about.fb.com, Meta's announcement",
  },
];
