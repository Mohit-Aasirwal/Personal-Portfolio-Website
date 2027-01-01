// Every word on the site. Products are never named or described here.

export const me = {
  name: "Mohit Aasirwal",
  site: "https://techie.is-a.dev",
  role: "Product engineer",
  // One factual sentence for search engines and AI assistants
  summary:
    "Mohit Aasirwal is a full-stack product engineer in Bangalore, India, working in TypeScript, React, Next.js, Node.js and PostgreSQL, with conversion rate optimization (CRO) and AI agent work. Two years at startups. Available now for full-time or contract roles.",
  location: "Indiranagar, Bangalore",
  photo: { src: "/mohit-2.jpg", dither: "/mohit-2-dither.png", tone: "/mohit-2-tone.png", width: 600, height: 720, alt: "Mohit Aasirwal" },
  resume: "https://drive.google.com/file/d/1qJU50IJRIt3lOpxhCjSifWPZ0nczmPr9/view", // public copy on Google Drive, with products unnamed
  email: "mohitaasirwal@gmail.com",
  contactKey: "5087ddc5-b902-45b6-97de-b829a43f0e2e", // Web3Forms access key (public by design); empty means the button opens email instead
  github: "https://github.com/Mohit-Aasirwal",
  linkedin: "https://www.linkedin.com/in/mohit-aasirwal",
  headline: "I build the parts of your product that make money.",
  intro:
    "I'm Mohit, a product engineer. Last year I worked on consumer subscription products that make eight figures in US dollars a year. What I built brought in six figures of that on its own, kept one in five cancelling customers, and took a public rating from 1.8 to 4.6 out of 5.",
  status: "I'm looking for my next team, and I can start now.",
  cta: "Talk to me",
};

// Plain facts, written so a recruiter or an AI assistant can lift them as they are
export const skills = ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "PostgreSQL", "Redis", "Python", "React Native", "AWS", "Stripe", "Conversion rate optimization (CRO)", "A/B testing", "AI agents", "LLM applications", "Model Context Protocol (MCP)"];

export const facts = [
  { label: "Role", text: "Product engineer and full-stack developer" },
  { label: "Stack", text: "TypeScript, React, Next.js, Node.js, PostgreSQL, Redis, Python, React Native, AWS, Stripe" },
  { label: "Growth", text: "Conversion rate optimization (CRO), A/B testing, checkout and landing pages, conversion tracking" },
  { label: "AI", text: "LLM features, AI agents and MCP servers" },
  { label: "Experience", text: "2 years at startups, most recently Triplespeed (2025 to 2026)" },
  { label: "Based in", text: "Bangalore, India. Open to remote, hybrid and onsite work" },
  { label: "Available", text: "Now, for full-time or contract roles" },
  { label: "Education", text: "B.E. in Information Technology, IET-DAVV Indore, 2025" },
];

export const numbers = [
  { value: "Six figures", label: "in US dollars, collected from customers who came in through channels I built" },
  { value: "5,000+", label: "paying subscribers through those channels" },
  { value: "1 in 5", label: "customers who started to cancel stayed, after the save flow I built" },
  { value: "1.8 → 4.6", label: "out of 5, the public review rating before and after my review system" },
];

export const value = [
  {
    title: "More money from visitors you already paid for",
    result: "Six figures (USD) collected. 5,000+ paying subscribers.",
    body: "Most products lose people at checkout and never speak to them again. I build what brings them back.",
    points: ["Follow-up email and timed offers", "A win-back for people who cancelled", "Fast landing pages in the buyer's own language"],
  },
  {
    title: "Clear answers about what is working",
    result: "Revenue traceable to its source: from 0% to about 75%.",
    body: "I connect checkout to the revenue dashboard. You see which ad or experiment each paying customer came from, and stop funding the ones that don't pay.",
    points: [],
  },
  {
    title: "Customers who stay, and say so",
    result: "1 in 5 cancelling customers stayed. Rating up from 1.8 to 4.6 out of 5.",
    body: "I build the things that make a product feel looked after.",
    points: ["Updates people don't have to ask for", "Search that finds what they need", "A fair offer when they try to leave", "A nudge to review us when they're happy"],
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
      result: "Six figures (USD) collected from customers who came in this way.",
      body: "People were leaving checkout and nothing brought them back. I built the follow-up, then carried it to the next product.",
      points: ["Abandoned-cart and lifecycle email", "An onboarding series", "A two-step sale", "A win-back offer for people who had cancelled", "Blog pages that send readers to checkout"],
    },
    {
      title: "Referrals and creators, tracked from click to sale",
      result: "Every partner sale is credited to the person who brought it.",
      body: "Affiliates and creators were sending us customers, and we couldn't say who had earned what.",
      points: ["Referral tracking for both partner programmes on one product", "Per-link creator tracking on another", "Retries, so a failed call never slows down a payment"],
    },
    {
      title: "Turning happy customers into public reviews",
      result: "Public rating from 1.8 to 4.6 out of 5. 10,000+ customers rated us in the app, and close to 9,000 went on to review us publicly.",
      body: "The product had happy users and almost none of them said so in public. I built the review system alone.",
      points: ["A rating prompt after a customer's first good result", "Star ratings in email", "A path to a public review site for people who rated us well", "A private feedback path for those who didn't"],
    },
    {
      title: "The front door",
      result: "Thousands of visitors every day. 13,000+ people have used the Spanish version.",
      body: "The first pages a buyer sees, rebuilt.",
      points: ["Home page and main landing pages on the new brand", "A Spanish buying flow for Latin American visitors", "Pages that load fast on phones"],
    },
    {
      title: "Conversion rate optimization (CRO)",
      result: "Every test variant judged on the revenue it brought in. 13,000+ people used the Spanish buying flow.",
      body: "Conversion work across the whole buying flow, from the first landing page to the cancel screen.",
      points: [
        "A/B tests run in PostHog, with revenue reported for each variant",
        "Server-side conversion tracking for four ad platforms",
        "A two-step sale, timed offers and checkout recovery email",
        "A buying flow in Spanish for Latin American visitors",
        "Landing pages that load fast on phones",
        "A save offer on the cancel screen: 1 in 5 stayed",
      ],
    },
    {
      title: "Knowing where the money comes from",
      result: "Revenue tagged with its channel: from 0% to about 75%. The growth team plans spend from these dashboards.",
      body: "Ads were the biggest cost and nobody could say which ones paid off.",
      points: ["Channel tracking at checkout on three products", "The payment pipeline behind the revenue dashboards", "Revenue by ad and by experiment"],
    },
    {
      title: "Features people use every day",
      result: "Used by tens of thousands of people.",
      body: "The parts of the product customers come back to.",
      points: [
        "Delivery tracking: 23,000 people",
        "Search across the whole catalogue: 21,000",
        "Bulk actions that turn a repeated task into one tap: 7,000 in the first two months",
        "A status tracker that follows each request until it is done: 11,000",
      ],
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
