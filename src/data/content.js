/*
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE. Components only read from this file.
 * ─────────────────────────────────────────────────────────────
 *
 *  ADD A PROJECT
 *  Copy one object in `projects` below, paste it where you want it in the
 *  list, and change the text. That's it. Numbers (01, 02…) are automatic.
 *
 *    {
 *      title: "My New Project",
 *      description: "One line about what it does.",
 *      stack: ["React", "Tailwind"],
 *      live: "https://example.com",   // "" hides the "Live ↗" link
 *      image: "",                       // optional, e.g. "/projects/my-project.png"
 *      featured: false,                 // true moves it to the top
 *    },
 *
 *  Put project images in /public/projects/ and reference them as
 *  "/projects/<file>.png".
 *
 *  Any field left empty ("") is hidden automatically.
 *
 *  In intro paragraphs, wrap a word in {curly braces} to draw the red
 *  hand-drawn circle around it.
 */

import {
  siCss,
  siFigma,
  siGit,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
} from "simple-icons";

export const site = {
  name: "Ayoola Omoniyi",
  role: "Frontend Engineer",
  location: "Lagos, Nigeria",
  timezone: "Africa/Lagos",
  email: "omoniyisultan9@gmail.com",
  // Used for Google (structured data). Social profiles for Google come
  // automatically from the http(s) links in `contact.rows` below.
  url: "https://ayobuilds.vip/",
  alternateNames: ["Ayotheg", "AyotheGrapher"],
};

export const intro = {
  // The first paragraph is the larger lead line; the rest are muted.
  paragraphs: [
    "I love building cool stuff, breaking things, and figuring out how they work.",
    "I’m a frontend engineer who builds complete, working products, from polished interfaces to the logic behind them, with a designer’s eye for UI/UX.",
    "I’m also {multifaceted}: I design, shoot and edit, and I’m a tech nerd at heart, curious about everything.",
  ],
};

// RESUME DOWNLOAD
// Place your PDF in /public/resume.pdf (or update `href` below to match your
// filename, e.g. "/Ayoola-Omoniyi-Resume.pdf"). Leave `href` as "" to hide it.
export const resume = {
  label: "Resume ↓",
  href: "/resume.pdf",
  filename: "Ayoola-Omoniyi-Resume.pdf",
};

export const heroLinks = [
  { label: "GitHub", href: "https://github.com/Ayotheg" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/omoniyisultan" },
  { label: "X", href: "https://x.com/AyotheGrapher_" },
  { label: "Instagram", href: "https://instagram.com/haywhyshotz_" },
];

export const projects = [
  {
    title: "Maps By FUTA",
    description:
      "Campus navigation web app that helps FUTA students find any building, office or lecture hall.",
    stack: ["React", "Supabase", "Tailwind"],
    live: "https://mapsbyfuta.xyz",
    image: "", // optional: /projects/mapsbyfuta.png
    featured: true,
    insights: {
      highlights: [
        { value: "1.2k+", label: "monthly visitors" },
        { value: "25k+", label: "actions" },
      ],
      toggle: "Insights",
      period: "30-day snapshot",
      rows: [
        { label: "Unique visitors", value: "1,212", change: "+27%" },
        { label: "Visits", value: "5,810", change: "+244%" },
        { label: "Page views", value: "9,586", change: "+140%" },
        { label: "In-app actions", value: "25,996", detail: "taps, searches, directions" },
        { label: "Avg. session", value: "5 min" },
        { label: "Device split", value: "91% mobile · 9% desktop" },
      ],
    },
  },
  {
    title: "CAC VOC",
    description:
      "Website for CAC Agbala Itura, Oke-Odo: services, events and ministry information.",
    stack: ["React", "Tailwind"],
    live: "https://cacvoc-web.vercel.app",
    image: "",
    featured: false,
  },
  {
    title: "Kayze Concept",
    description: "Website redesign for Kayze Concept.",
    stack: ["React", "Tailwind"],
    live: "https://kayze-concept.shop",
    image: "",
    featured: false,
  },
  {
    title: "Jossyglamour",
    description: "Client website rebuild.",
    stack: ["JavaScript", "CSS"],
    live: "https://jossyglamour.com",
    image: "",
    featured: false,
  },
  {
    title: "Eductar",
    description:
      "Animated onboarding and student authentication experience for a learning platform.",
    stack: ["React", "Tailwind", "GSAP"],
    live: "https://eductar.vercel.app/",
    image: "",
    featured: false,
  },
  {
    title: "ColorMatch NG",
    description:
      "AI-powered paint colour suggestion tool built for Nigerian paint shops.",
    stack: ["React", "Tailwind"],
    live: "https://color-match-ng.vercel.app/",
    image: "",
    featured: false,
  },
  {
    title: "Proposal Web",
    description:
      "Interactive chapter-by-chapter proposal experience with motion, gallery and music.",
    stack: ["React", "Framer Motion"],
    live: "https://proposal-web-pied.vercel.app/",
    image: "",
    featured: false,
  },
  {
    title: "Transformation Haven",
    description:
      "Website for Transformation Haven Caring Hearts Foundation: causes, outreach and donations.",
    stack: ["HTML", "SCSS", "JavaScript"],
    live: "https://thchf.org/",
    image: "",
    featured: false,
  },
  {
    title: "CBG Consulting",
    description:
      "Corporate website for a UK business advisory and digital transformation firm.",
    stack: ["HTML", "CSS", "GSAP"],
    live: "https://cbg-consultation.github.io/CBGConsultingLtd/",
    image: "",
    featured: false,
  },
  {
    title: "Welders Kit",
    description:
      "Mobile web toolkit for welders with calculators, safety guides and field utilities.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://ayotheg.github.io/welderskit/",
    image: "",
    previewMode: "mobile",
    featured: false,
  },
  {
    title: "Finder AI",
    description:
      "Mobile computer-vision web app that locates household objects from a prompt and photo.",
    stack: ["JavaScript", "Roboflow", "CSS"],
    live: "https://ayotheg.github.io/Finder-AI/",
    image: "",
    previewMode: "mobile",
    featured: false,
  },
];

export const allProjectsLink = {
  label: "See all projects on GitHub ↗",
  href: "https://github.com/Ayotheg?tab=repositories",
};

// `icon` comes from the simple-icons package (import it at the top).
// Leave `icon` as null to show the name only.
export const stack = [
  { name: "HTML", icon: siHtml5 },
  { name: "CSS", icon: siCss },
  { name: "JavaScript", icon: siJavascript },
  { name: "TypeScript", icon: siTypescript },
  { name: "React", icon: siReact },
  { name: "Next.js", icon: siNextdotjs },
  { name: "Tailwind", icon: siTailwindcss },
  { name: "Vite", icon: siVite },
  { name: "Git", icon: siGit },
  { name: "Figma", icon: siFigma },
  // { name: "After Effects", icon: null },
];

// Oldest first. The last entry gets the filled (current) dot.
export const education = [
  {
    stage: "Secondary · Junior & Senior",
    school: "Vetland Senior Grammar School, Agege",
    detail: "SSCE",
    years: "2019 – 2025",
  },
  {
    stage: "Tertiary",
    school: "Federal University of Technology, Akure",
    detail: "B.Tech Information Technology",
    years: "2025 – 2030",
  },
];

export const hackathons = [
  { event: "Ogun Innovate Hackathon", note: "Team Async", year: "2026" },
  { event: "Wema Bank Hackaholics 7.0", note: "Participant", year: "2026" },
];

export const beyondCode = {
  text: "Outside code I design, animate, shoot and edit. That work lives on Instagram.",
  rows: [
    {
      label: "Graphic design & motion",
      value: "@oasvisuals_",
      href: "https://instagram.com/oasvisuals_",
    },
    {
      label: "Photography, film & content",
      value: "@haywhyshotz_",
      href: "https://instagram.com/haywhyshotz_",
    },
  ],
};

export const contact = {
  heading: "If you’re building something meaningful, let’s work together.",
  button: { label: "Email me ↗", href: "mailto:omoniyisultan9@gmail.com" },
  // Outlined button next to "Email me". Paste your Cal.com / Calendly link;
  // "" hides it.
  booking: { label: "Book a call ↗", href: "https://cal.com/omoniyi-sultan/15min" },
  // Quick-message form, hidden until the visitor opens it. Get a free access
  // key at https://web3forms.com (enter your email, it's sent to you) and
  // paste it here. Messages arrive in your inbox. "" hides the form.
  // The key is safe to have in the page; it only lets people send to you.
  quickNote: {
    accessKey: "12ca2455-76f2-44ea-a207-81c7242523cf",
    prompt: "Not an email person?",
    toggle: "Leave a quick note",
    success: "Thanks, I’ll get back to you soon.",
  },
  rows: [
    { label: "Email", value: "omoniyisultan9@gmail.com", href: "mailto:omoniyisultan9@gmail.com" },
    { label: "GitHub", value: "@Ayotheg", href: "https://github.com/Ayotheg" },
    { label: "LinkedIn", value: "omoniyisultan", href: "https://www.linkedin.com/in/omoniyisultan" },
    { label: "X", value: "@AyotheGrapher_", href: "https://x.com/AyotheGrapher_" },
    { label: "Instagram", value: "@haywhyshotz_", href: "https://instagram.com/haywhyshotz_" },
    { label: "Design & motion", value: "@oasvisuals_", href: "https://instagram.com/oasvisuals_" },
  ],
};


