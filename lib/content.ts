/**
 * All site copy lives here so it can be edited without touching components.
 * Everything below comes from the owner's CV. Anything marked PLACEHOLDER is
 * stand-in text that still needs a real value.
 */

const name = "Umar Ibrahim Aliyu";

export const profile = {
  name,
  role: "Cybersecurity learner, ethical hacking",
  location: "Sabon Garin Narabi, Toro, Bauchi State, Nigeria",
  email: "humiyak001@gmail.com",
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
  // The motto from the CV. Each word is revealed in turn by the declassify
  // animation, so keep each line to a single word.
  headline: ["Learning.", "Practiced.", "Responsible."],
  intro:
    "I'm a beginner cybersecurity learner studying ethical hacking. I practise in safe labs, on systems I own or have permission to test.",
  primaryCta: { label: "See my projects", href: "#projects" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
};

export const about = {
  heading: "Learning ethical hacking the safe way",
  paragraphs: [
    "I'm Umar, a beginner cybersecurity learner building practical skills in Linux, networking, Python and ethical hacking through guided study and safe lab practice.",
    "I build and test simple Python socket programs in a local lab, practise basic network troubleshooting, and learn security concepts responsibly: only on systems I own or have permission to test.",
  ],
  facts: [
    { term: "Stage", detail: "Beginner cybersecurity learner" },
    { term: "Focus", detail: "Linux, networking, Python, ethical hacking" },
    {
      term: "Practice",
      detail: "Safe labs, only on systems I own or have permission to test",
    },
  ],
  education: [
    {
      title: "Mechatronics Engineering",
      place: "Abubakar Tafawa Balewa University, Bauchi",
      period: "Currently in 300 level",
    },
  ],
  skills: [
    {
      term: "Systems",
      detail: "Linux and Kali fundamentals, command line and file management",
    },
    { term: "Networking", detail: "IP, DNS, HTTP and HTTPS basics" },
    { term: "Code", detail: "Python fundamentals for cybersecurity" },
    {
      term: "Tools",
      detail:
        "Kali Linux, VirtualBox, Windows command line and PowerShell, basic networking utilities",
    },
  ],
};

export type Project = {
  title: string;
  kind: string;
  summary: string;
  /** A measurable result. Leave it out unless there is a real one. */
  outcome?: string;
  tags: string[];
  /** Public links. Leave both out if the work is not published yet. */
  links?: { github?: string; demo?: string };
  /** Shown on the home page. Every project appears on /projects. */
  featured?: boolean;
  /** Optional 16:10 screenshot or diagram. A placeholder shows when omitted. */
  image?: { src: string; alt: string };
};

// Practice from the CV. Add a GitHub link to a project once its code is online.
export const projects: Project[] = [
  {
    title: "Python socket programs",
    kind: "Local lab practice",
    summary:
      "Simple client and server programs that talk to each other over a network, built and tested only inside my own lab.",
    tags: ["Python", "Sockets", "Networking"],
    featured: true,
  },
  {
    title: "Network troubleshooting",
    kind: "Hands-on practice",
    summary:
      "Practising how to work out why a connection fails, using basic networking utilities and the Windows command line and PowerShell.",
    tags: ["IP and DNS", "Command line", "PowerShell"],
    featured: true,
  },
  {
    title: "Kali Linux and VirtualBox lab",
    kind: "Safe practice environment",
    summary:
      "A virtual lab where I practise ethical hacking concepts on systems I own, so nothing I learn touches anyone else's.",
    tags: ["Kali Linux", "VirtualBox", "Ethical hacking"],
    featured: true,
  },
];

export const projectsPage = {
  heading: "Projects",
  intro:
    "Practice from my learning labs. I only test systems I own or have permission to test.",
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
  { id: "github", label: "GitHub", href: "https://github.com/umaribrahimaliyu2023-droid" },
  { id: "twitter", label: "Twitter (X)", href: "https://x.com/" }, // PLACEHOLDER
] as const;

export type SocialId = (typeof socials)[number]["id"];

export const contact = {
  heading: "Let's connect",
  body: "Questions, advice, or an opportunity for a learner? Send me a message and I'll reply as soon as I can.",
  links: socials.filter(
    (social) => social.id === "github" || social.id === "linkedin",
  ),
};
