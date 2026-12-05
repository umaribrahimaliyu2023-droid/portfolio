/**
 * All site copy lives here so it can be edited without touching components.
 * Anything marked PLACEHOLDER is stand-in text. Replace it with your own details.
 */

const name = "Jane Smith"; // PLACEHOLDER

export const profile = {
  name,
  role: "Ethical hacker and penetration tester", // PLACEHOLDER
  location: "Austin, Texas", // PLACEHOLDER
  email: "jane.smith@example.com", // PLACEHOLDER
  // To change the photo, replace public/profile.jpg or point `src` at a new
  // file in /public. A 4:5 portrait (for example 960x1200) fits the frame best.
  image: {
    src: "/profile.jpg",
    alt: `Portrait of ${name}`,
  },
};

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  // Each word is revealed in turn by the declassify animation.
  headline: ["I break into systems", "so attackers can't."],
  intro:
    "Companies hire me to attack their web apps, networks and people before a real criminal does, then I show them how to close every door I found.",
  primaryCta: { label: "See my projects", href: "#projects" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
};

export const about = {
  heading: "Hired to think like the attacker",
  // PLACEHOLDER: everything in this block is sample background. Replace it
  // with your own story, qualifications and skills.
  paragraphs: [
    "I'm Jane, a penetration tester based in Austin. I started by taking things apart: routers, old phones, then web apps. I found out that most breaches don't come from clever zero-days. They come from a forgotten admin page or a password reused for years.",
    "Today I test web applications, APIs and internal networks for a living, and I write reports that engineers can act on the same day. A finding is only useful if the team can reproduce it and knows how to fix it.",
  ],
  facts: [
    { term: "Experience", detail: "5 years in offensive security" },
    { term: "Focus", detail: "Web apps, APIs, Active Directory" },
    { term: "Availability", detail: "Open to new engagements" },
  ],
  education: [
    {
      title: "BSc Cybersecurity and Digital Forensics",
      place: "Example University",
      period: "2017 to 2021",
    },
    {
      title: "Offensive Security Certified Professional (OSCP)",
      place: "OffSec",
      period: "2022",
    },
    {
      title: "Certified Ethical Hacker (CEH)",
      place: "EC-Council",
      period: "2021",
    },
  ],
  skills: [
    {
      term: "Testing",
      detail: "Web apps, APIs, Active Directory, cloud misconfigurations",
    },
    { term: "Tools", detail: "Burp Suite, Nmap, Metasploit, BloodHound" },
    { term: "Code", detail: "Python, Bash, TypeScript, SQL" },
    {
      term: "Reporting",
      detail: "Clear write-ups with fixes engineers can ship",
    },
  ],
};

export type Project = {
  title: string;
  kind: string;
  summary: string;
  outcome: string;
  tags: string[];
  /** Public links. Leave both out for confidential client work. */
  links?: { github?: string; demo?: string };
  /** Shown on the home page. Every project appears on /projects. */
  featured?: boolean;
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
    featured: true,
  },
  {
    title: "Active Directory attack path mapping",
    kind: "Internal network assessment",
    summary:
      "Mapped how a single phished workstation could reach domain admin.",
    outcome: "Shortest path to domain admin cut from 4 hops to none.",
    tags: ["BloodHound", "Kerberos", "Lateral movement"],
    featured: true,
  },
  {
    title: "Subdomain takeover scanner",
    kind: "Open-source tool",
    summary:
      "A small Python tool that finds dangling DNS records pointing at unclaimed services.",
    outcome: "Used to report 20+ valid issues through bug bounty programs.",
    tags: ["Python", "DNS", "Bug bounty"],
    links: { github: "https://github.com/" },
    featured: true,
  },
  {
    title: "Capture the flag write-ups",
    kind: "Research and training",
    summary:
      "Step-by-step solutions to machines and challenges, written for people learning the craft.",
    outcome: "Top 1% on a public training platform.",
    tags: ["CTF", "Writing", "Reverse engineering"],
    links: { github: "https://github.com/", demo: "https://example.com/" },
    featured: true,
  },
  {
    title: "Phishing awareness simulator",
    kind: "Security awareness",
    summary:
      "A self-hosted tool that sends safe, labelled test emails and shows teams which lures they fell for.",
    outcome: "Click rate fell from 31% to 9% over three campaigns.",
    tags: ["Python", "Social engineering", "Training"],
    links: { github: "https://github.com/", demo: "https://example.com/" },
  },
  {
    title: "Detection lab",
    kind: "Research",
    summary:
      "A virtual lab that replays common attacks and records exactly what a defender would see in the logs.",
    outcome: "12 detection rules published and reused by other teams.",
    tags: ["Blue team", "Sigma", "Logging"],
    links: { github: "https://github.com/" },
  },
];

export const projectsPage = {
  heading: "Projects",
  intro:
    "Client engagements, open-source tools and research. Client names and details are left out where the work is confidential.",
};

// The footer shows all of these as icons; the contact section reuses GitHub
// and LinkedIn. Entries marked PLACEHOLDER still need your own profile link.
export const socials = [
  // wa.me needs the international format: Nigeria's +234 replaces the leading 0.
  { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/2347014948485" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/humiyak010" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/humuyak" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@Humiyak-001" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/umar-ibrahim-1903a33b3" },
  { id: "github", label: "GitHub", href: "https://github.com/" }, // PLACEHOLDER
  { id: "twitter", label: "Twitter (X)", href: "https://x.com/" }, // PLACEHOLDER
] as const;

export type SocialId = (typeof socials)[number]["id"];

export const contact = {
  heading: "Let's find the holes before someone else does",
  body: "Need a penetration test, a security review, or a second opinion on a fix? Tell me what you're protecting and I'll reply within two working days.",
  links: socials.filter(
    (social) => social.id === "github" || social.id === "linkedin",
  ),
};
