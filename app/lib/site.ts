// Central site config. Sign-up and sign-in point at the PortalMe app.
// Set NEXT_PUBLIC_APP_URL per environment; the default targets local dev.
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

// Origin this site is served from; makes social share image URLs absolute.
export const SITE_ORIGIN =
  process.env.NEXT_PUBLIC_SITE_ORIGIN || "http://localhost:3000";

/** Prefix a public/ file with the base path. next/link does this itself; <img> does not. */
export function assetPath(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

export const SIGN_UP_URL = `${APP_URL}/sign-up`;
export const SIGN_IN_URL = `${APP_URL}/sign-in`;

export const CTA_LABEL = "Start for free";
export const CTA_SUBLABEL = "Sign up free";

export type FeatureSlug =
  | "events"
  | "newsletter"
  | "social-posts"
  | "users"
  | "site";

export type Feature = {
  slug: FeatureSlug;
  name: string;
  tagline: string;
  summary: string;
  setList: string[];
};

export const FEATURES: Feature[] = [
  {
    slug: "events",
    name: "Events",
    tagline: "Open the doors on your next event.",
    summary:
      "Create events with a date, venue, imagery and a Google Map, and show them on your public calendar. Link your Eventbrite listing so ticket sales sit right alongside the event.",
    setList: [
      "Create as many events as you like, free, with Google Maps on every event",
      "Link an Eventbrite listing and import ticket buyers as subscribers (Portal Pro)",
      "A public events calendar on your site",
    ],
  },
  {
    slug: "newsletter",
    name: "Newsletter",
    tagline: "Invite your crowd back through the door.",
    summary:
      "Write, schedule and send newsletters to your subscribers from the workspace where your events live. Newsletters are part of Portal Pro.",
    setList: [
      "Compose a newsletter without leaving your workspace",
      "Save drafts and schedule a send for later",
      "Send to subscribers, including Eventbrite ticket buyers you import",
    ],
  },
  {
    slug: "social-posts",
    name: "Social posts",
    tagline: "Open a door where people scroll.",
    summary:
      "Draft and schedule Instagram posts for your events and announcements from your workspace. You connect your own Zernio account, and one Instagram profile is included with Portal Pro.",
    setList: [
      "Draft posts and save them for later",
      "Schedule a post, or publish it now",
      "See likes and comments on each post",
      "One Instagram profile included; add more for $5/mo each",
    ],
  },
  {
    slug: "users",
    name: "Users and analytics",
    tagline: "See who has stepped through, and from where.",
    summary:
      "See everyone who has joined your workspace, search by email, and remove access when needed. Location analytics show where members signed up from, so you can plan events and outreach closer to them.",
    setList: [
      "A member list you can search by email, showing each person's signup location",
      "Remove a member's access with one confirmation",
      "A map and top-areas list showing where members signed up, with each area's share of your audience",
      "Locations are approximate, based on IP address at signup",
    ],
  },
  {
    slug: "site",
    name: "Site and branding",
    tagline: "A space that looks like you.",
    summary:
      "Run your public website without a developer: events, posts, gallery, menu and partners. Custom branding with your colors, fonts and logo is part of Portal Pro; Portal Free keeps the default look.",
    setList: [
      "Posts, gallery, menu and partners in one place",
      "Your colors, fonts, logo and email header across your site and newsletters (Portal Pro)",
      "500 MB of photo storage free, unlimited with Portal Pro",
    ],
  },
];

export const MORE_ACTS = [
  "Calendar",
  "Gallery",
  "Menu",
  "Partners",
  "Posts",
];

export function getFeature(slug: string) {
  return FEATURES.find((f) => f.slug === slug);
}

export const FAQ = [
  {
    q: "Do I need a developer to use PortalMe?",
    a: "No. PortalMe is built for owners who run their own website and audience. Everything from events to newsletters is managed in plain language, in short sessions.",
  },
  {
    q: "What is included for free?",
    a: "Portal Free includes unlimited events, Google Maps on your events, and up to 500 MB of photo storage. Upgrade to Portal Pro when you want branding, the newsletter, Eventbrite or social posts.",
  },
  {
    q: "How does Eventbrite work with PortalMe?",
    a: "With Portal Pro you connect your Eventbrite account, link a listing to an event so ticket sales show alongside it, and can import ticket buyers as newsletter subscribers.",
  },
  {
    q: "Will my site look like PortalMe or like my brand?",
    a: "With Portal Pro, like your brand: your colors, fonts, logo and email header. On Portal Free your public site keeps the default look.",
  },
  {
    q: "Which social networks can I post to?",
    a: "Instagram today. You connect your own Zernio account; Portal Pro includes one Instagram profile and extra profiles are $5/mo each.",
  },
  {
    q: "Can I see who has joined my workspace?",
    a: "Yes. The Users page lists the people who have joined your workspace with their signup location, lets you search by email and remove access, and the analytics view maps where members signed up from. Locations are approximate and based on IP address at signup.",
  },
  {
    q: "What does it cost?",
    a: "Portal Free is $0. Portal Pro is $20/month per workspace. Each additional Instagram profile is $5/month. Billing is per workspace, not per person.",
  },
];

// Source of truth: website-portal-backend-prisma/docs/BILLING.md
export const PRO_PRICE = 20;
export const SOCIAL_ADDON_PRICE = 5;

export type Plan = {
  name: string;
  price: string;
  per?: string;
  blurb: string;
  features: string[];
  highlight?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Portal Free",
    price: "$0",
    blurb: "Everything you need to get your events online.",
    features: [
      "Unlimited events",
      "Google Maps on events",
      "Public events calendar",
      "Posts, gallery, menu and partners",
      "User management and signup location analytics",
      "Up to 500 MB photo storage",
    ],
  },
  {
    name: "Portal Pro",
    price: `$${PRO_PRICE}`,
    per: "/month per workspace",
    blurb: "Make it yours and reach your audience.",
    highlight: true,
    features: [
      "Everything in Free",
      "Custom branding: themes, logo and email header",
      "Unlimited photo storage",
      "Newsletter with drafts and scheduling",
      "Post analytics for Instagram: likes and comments",
      "Eventbrite integration: link listings, import ticket buyers",
      "1 Instagram profile via your Zernio account",
    ],
  },
];

export const ADDON = {
  name: "Extra Instagram profile",
  price: `+$${SOCIAL_ADDON_PRICE}`,
  per: "/month each",
  blurb:
    "Add more Instagram profiles to a Portal Pro workspace. Profiles beyond your Zernio plan's free allowance are also billed by Zernio.",
};

// Legal. Set NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL per environment; the fallback is
// a placeholder and must be replaced before launch.
export const PLATFORM_NAME = "PortalMe";
export const PRIVACY_CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL?.trim() || "privacy@example.com";
export const LEGAL_LAST_UPDATED = "December 26, 2026";
