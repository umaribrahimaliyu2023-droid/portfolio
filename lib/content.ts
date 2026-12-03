/**
 * All site copy lives here so it can be edited without touching components.
 * Anything marked PLACEHOLDER is stand-in text. Replace it with your own details.
 */

export const profile = {
  name: "Your Name", // PLACEHOLDER
  role: "Ethical hacker and penetration tester",
  location: "City, Country", // PLACEHOLDER
  email: "hello@example.com", // PLACEHOLDER
  // PLACEHOLDER: drop your photo in /public and point `src` at it.
  // A portrait at a 4:5 ratio (for example 1200x1500) fits the frame best.
  image: {
    src: "/profile-placeholder.svg",
    alt: "Portrait of the site owner",
  },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  // Each word is revealed in turn by the declassify animation.
  headline: ["I break into systems", "so attackers can't."],  intro:
    "I'm a penetration tester. Companies hire me to attack their web apps, networks and people before a real criminal does, then I show them how to close every door I found.",
  primaryCta: { label: "See my projects", href: "#projects" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
};

export const about = {
  heading: "Hired to think like the attacker",
  paragraphs: [
    // PLACEHOLDER: replace with your own story.
    "I started by taking things apart: routers, old phones, then web apps. I found out that most breaches don't come from clever zero-days. They come from a forgotten admin page or a password reused for years.",
    "Today I test web applications, APIs and internal networks, and I write reports that engineers can act on the same day. A finding is only useful if the team can reproduce it and knows how to fix it.",
  ],
  facts: [
    { term: "Focus", detail: "Web apps, APIs, Active Directory" },
    { term: "Certifications", detail: "OSCP, CEH (PLACEHOLDER)" },
    { term: "Tools", detail: "Burp Suite, Nmap, Metasploit, BloodHound" },
    { term: "Languages", detail: "Python, Bash, TypeScript" },
  ],
};

export type Project = {
  title: string;
  kind: string;
  summary: string;
  outcome: string;
  tags: string[];
  href?: string;
  /** Optional 16:10 screenshot or diagram. A placeholder shows when omitted. */
  image?: { src: string; alt: string };
};

// PLACEHOLDER projects. Swap in real engagements, CTF write-ups or tools.
export const projects: Project[] = [
  {
    title: "Retail platform penetration test",
    kind: "Web application assessment",
    summary:
      "Full black-box test of an e-commerce platform and its payment API.",
    outcome: "14 findings, 3 critical, all fixed within a month.",
    tags: ["OWASP Top 10", "Burp Suite", "API security"],
  },
  {
    title: "Active Directory attack path mapping",
    kind: "Internal network assessment",
    summary:
      "Mapped how a single phished workstation could reach domain admin.",
    outcome: "Shortest path to domain admin cut from 4 hops to none.",
    tags: ["BloodHound", "Kerberos", "Lateral movement"],
  },
  {
    title: "Subdomain takeover scanner",
    kind: "Open-source tool",
    summary:
      "A small Python tool that finds dangling DNS records pointing at unclaimed services.",
    outcome: "Used to report 20+ valid issues through bug bounty programs.",
    tags: ["Python", "DNS", "Bug bounty"],
    href: "https://github.com/",
  },
  {
    title: "Capture the flag write-ups",
    kind: "Research and training",
    summary:
      "Step-by-step solutions to machines and challenges, written for people learning the craft.",
    outcome: "Top 1% on a public training platform.",
    tags: ["CTF", "Writing", "Reverse engineering"],
    href: "https://github.com/",
  },
];

export const contact = {
  heading: "Let's find the holes before someone else does",
  body: "Need a penetration test, a security review, or a second opinion on a fix? Tell me what you're protecting and I'll reply within two working days.",
  links: [
    // PLACEHOLDER URLs
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
};
