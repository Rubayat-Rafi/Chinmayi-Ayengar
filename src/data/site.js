/**
 * Single source of truth for every piece of copy on the site.
 *
 * Everything marked TODO is a placeholder — swap in the real numbers, brands
 * and links here and the whole site updates. Nothing below is hard-coded
 * anywhere else.
 */

export const profile = {
  name: "Chinmayi Ayengar",
  firstName: "Chinmayi",
  lastName: "Ayengar",
  pronouns: "she/her",
  handle: "@chinmayiiayengarrrr",
  collabHandle: "@chinmayiayengarr",
  locations: ["Mumbai", "Squamish, BC"],
  roles: ["Content Creator", "Fashion & Beauty", "Lifestyle"],
  tagline: "My niche? Being a baddie.",
  intro:
    "Fashion, beauty and everyday chaos — shot between a Mumbai high-rise and a mountain town in British Columbia. I make content that stops the scroll and makes people want the thing.",
  // TODO: replace with the address brands should actually reach you on.
  email: "hello@chinmayiayengar.com",
  availability: "Booking collabs for 2026",
};

export const socials = [
  {
    label: "Instagram",
    handle: "@chinmayiiayengarrrr",
    href: "https://instagram.com/chinmayiiayengarrrr",
    icon: "instagram",
    primary: true,
  },
  {
    label: "Collabs",
    handle: "@chinmayiayengarr",
    href: "https://instagram.com/chinmayiayengarr",
    icon: "mail",
  },
  // TODO: add TikTok / YouTube / Snapchat here if those accounts are active.
];

/**
 * `value` is what shows on screen. Set a stat to `null` to hide it entirely
 * rather than shipping a made-up number.
 */
export const stats = [
  { value: "23.4K", label: "Followers", detail: "Instagram" },
  { value: "328", label: "Posts", detail: "and counting" },
  { value: "2", label: "Cities", detail: "Mumbai · Squamish" },
  { value: "< 24h", label: "Reply time", detail: "on collab DMs" },
  // TODO: pull these from Instagram Insights (last 30 days) and un-comment.
  // { value: "8.2%", label: "Engagement", detail: "avg. per post" },
  // { value: "112K", label: "Monthly reach", detail: "accounts reached" },
];

export const audience = [
  { label: "Core age", value: "16–24" },
  { label: "Top gender", value: "78% women" }, // TODO: confirm from Insights
  { label: "Top cities", value: "Mumbai · Vancouver · Delhi" }, // TODO
  { label: "Top format", value: "Reels" },
];

/**
 * Mirrors the Instagram highlight reels — these are the "worlds" the feed
 * lives in, and the easiest way for a brand to see the range.
 */
export const worlds = [
  {
    title: "BC",
    caption: "Mountains, lakes and cold-water mornings in Squamish.",
    tint: "from-emerald-500/25 to-sky-500/10",
  },
  {
    title: "Prom '26",
    caption: "Getting-ready reels, fits and the full glam run-through.",
    tint: "from-flame/30 to-fuchsia-500/10",
  },
  {
    title: "Grad '26",
    caption: "The last-year-of-school diary, start to finish.",
    tint: "from-violet-500/25 to-indigo-500/10",
  },
  {
    title: "Attention",
    caption: "The loud ones. Trending audio, fast cuts, high saves.",
    tint: "from-amber-500/25 to-flame/10",
  },
  {
    title: "Feminist",
    caption: "Saying the thing. The posts that start the comment section.",
    tint: "from-rose-500/25 to-purple-500/10",
  },
  {
    title: "Summer '26",
    caption: "Sun, beaches, and every fit that came with them.",
    tint: "from-orange-400/25 to-yellow-400/10",
  },
];

export const about = {
  heading: "The girl behind the grid",
  body: [
    "I'm Chinmayi — eighteen, graduating in 2026, and permanently between two time zones. Half my life happens in Mumbai, the other half in Squamish, British Columbia, and the feed sits somewhere in the middle: Indian fashion and beauty with a very Canadian outdoors streak.",
    "I started posting because I liked getting ready. 23,000 people later it turned into something that actually moves product — get-ready-with-me reels, honest reviews, fit checks, and the occasional post that makes the comment section argue.",
    "If your brand wants a young audience that trusts the person recommending things to them, that's the whole pitch.",
  ],
  facts: [
    { label: "Based in", value: "Mumbai / Squamish, BC" },
    { label: "Languages", value: "English · Hindi" },
    { label: "Shoots in", value: "Vertical 4K · natural light" },
    { label: "Turnaround", value: "5–7 days from product" },
  ],
};

/**
 * TODO: add each brand you've actually worked with. `logo` is optional —
 * without one the name is set in the display serif, which looks intentional.
 */
export const partners = [
  {
    name: "LeanFit",
    note: "Affiliate partner",
    href: "https://leanfit.ca/CHINMAYIIAYENGAR",
  },
];

export const services = [
  {
    title: "Instagram Reel",
    price: "From ₹—", // TODO: set your rate
    summary:
      "A single concept-to-delivery vertical video: script, shoot, edit, trending audio, on-screen text.",
    includes: [
      "1 in-feed Reel (15–45s)",
      "2 rounds of revisions",
      "Cross-posted to Stories",
      "Usage rights for 30 days",
    ],
  },
  {
    title: "Story Series",
    price: "From ₹—",
    summary:
      "3–5 frames that walk my audience through the product the way I'd tell a friend about it.",
    includes: [
      "3–5 Story frames",
      "Link sticker + swipe-through",
      "Poll or question sticker",
      "Screenshot of insights after 24h",
    ],
    featured: true,
  },
  {
    title: "UGC Package",
    price: "From ₹—",
    summary:
      "Raw and edited vertical footage licensed to you — post it on your own channels or run it as paid.",
    includes: [
      "3 edited videos + raw files",
      "No posting on my feed required",
      "Whitelisting available",
      "6-month usage rights",
    ],
  },
  {
    title: "Long-term Ambassador",
    price: "Custom",
    summary:
      "A monthly retainer for brands that want to show up consistently instead of once.",
    includes: [
      "Monthly content calendar",
      "Discount code + affiliate link",
      "Event and launch coverage",
      "Priority turnaround",
    ],
  },
];

export const process = [
  {
    title: "Say hi",
    body: "Send the brief — product, timeline, budget range and what a win looks like for you.",
  },
  {
    title: "Concept",
    body: "I come back within 24 hours with two ideas and a rate, tailored to what performs on my page.",
  },
  {
    title: "Shoot & edit",
    body: "Product arrives, I shoot in natural light, and you see a draft before anything goes live.",
  },
  {
    title: "Live + report",
    body: "It posts, and 72 hours later you get reach, saves, shares and link clicks in one screenshot.",
  },
];

export const faqs = [
  {
    q: "How do I book a collaboration?",
    a: "DM @chinmayiayengarr on Instagram or use the form on this page. Include the product, your timeline and a budget range — briefs with all three get answered first.",
  },
  {
    q: "Do you do gifted collaborations?",
    a: "Occasionally, for brands I already use and would post about anyway. For anything with a deliverable, deadline or usage rights attached, it's a paid collaboration.",
  },
  {
    q: "Can you ship to both India and Canada?",
    a: "Yes. I split the year between Mumbai and Squamish, BC — just tell me which window you're aiming for and I'll confirm where I'll be.",
  },
  {
    q: "Who's your audience?",
    a: "Mostly 16–24, majority women, concentrated in Mumbai, Vancouver and Delhi. They're there for fashion, beauty and getting-ready content.",
  },
  {
    q: "Do I get the raw footage?",
    a: "With the UGC package, yes — raw and edited files, plus usage rights for six months. For in-feed Reels, raw footage can be added on.",
  },
];

/** Site credit, shown in the footer. */
export const credit = {
  name: "Abu Rubayat",
  href: "https://ar-portf-ol-io.vercel.app",
};

export const nav = [
  { label: "Home", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Work With Me", to: "/collab" },
];

/** Categories used by the portfolio filter bar. */
export const categories = [
  "All",
  "Fashion",
  "Beauty",
  "Swimwear",
  "Lifestyle",
  "Travel",
  "Fitness",
];
