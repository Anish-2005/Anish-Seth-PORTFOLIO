import { profile } from "@/data/profile";

export const siteConfig = {
  name: profile.name,
  role: "AI/ML Engineer",
  shortRole: "AI/ML Engineer",
  description:
    "Anish Seth is an AI/ML engineer in Kolkata who builds AI agents that work with real data, mostly on AWS Bedrock with LangGraph and MCP, plus full-stack apps in Next.js and FastAPI. National finalist at Smart India Hackathon and IDE Bootcamp.",
  /** What search results show under the title: name first, under ~160 characters so it isn't cut off. */
  metaDescription:
    "Anish Seth is an AI/ML engineer in Kolkata who builds AI agents on AWS Bedrock with LangGraph and MCP, and a two-time Smart India Hackathon national finalist.",
  // Vercel serves the site on www (the apex redirects there), so www is the canonical address.
  url: "https://www.anishseth.in",
  locale: "en-US",
  sameAs: {
    linkedin: profile.links.linkedin,
    github: profile.links.github,
    instagram: profile.links.instagram,
    x: profile.links.x,
    leetcode: profile.links.leetcode,
    linktree: profile.links.linktree,
    email: `mailto:${profile.email}`,
    website: "https://www.anishseth.in",
  },
  /** Every public profile that belongs to this person (schema.org sameAs and rel="me"). */
  profiles: [
    profile.links.github,
    profile.links.linkedin,
    profile.links.x,
    profile.links.instagram,
    profile.links.leetcode,
    profile.links.linktree,
    // The photography site names this same Person, so the two sites vouch for each other.
    "https://photos.anishseth.in",
    "https://stackoverflow.com/users/27832882/anish-seth",
    "https://www.hackerrank.com/profile/anishseth0510",
    "https://www.geeksforgeeks.org/profile/anishse10t1",
    "https://www.figma.com/@anishseth",
    "https://www.facebook.com/anishsethx",
  ],
  twitter: "@AnishSethx",
  /** The dedicated photography site. /photography introduces it and links there. */
  photoSite: { url: "https://photos.anishseth.in", host: "photos.anishseth.in" },
  /** Bump when page content changes; feeds sitemap lastmod (an honest date beats "now" on every build). */
  updated: "2026-12-02",
  location: profile.location,
  resume: {
    label: "Résumé",
    href: profile.links.resume,
  },
  nav: [
    { label: "About", href: "/#about", id: "about" },
    { label: "Experience", href: "/#experience", id: "experience" },
    { label: "Work", href: "/#work", id: "work" },
    { label: "Skills", href: "/#skills", id: "skills" },
    { label: "Writing", href: "/notes", id: "writing" },
    { label: "Contact", href: "/#contact", id: "contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
