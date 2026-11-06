/*
 * ─────────────────────────────────────────────────────────────
 *  EVERYTHING YOU EDIT LIVES IN THIS FILE.
 *  Add a project → copy a block in `projects`, change it, save.
 *  Leave a field out (or set it to "") and it simply won't show.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Ayotheg",
  role: "Frontend developer",
  // Short intro. Keep it to one or two sentences.
  intro:
    "I build clean, fast interfaces for the web. Also a designer, motion artist and commercial photographer.",
  location: "Akure, Nigeria",
  timezone: "Africa/Lagos", // drives the live clock in the footer
  updated: "Nov 6, 2026",
  email: "", // TODO: the email you want public. Empty = hidden.
  // Put your CV in /public and set the path, e.g. "/cv.pdf". Empty = hidden.
  cv: "",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Ayotheg" },
  { label: "X", href: "https://x.com/AyotheGrapher_" },
  { label: "Instagram", href: "https://instagram.com/YOUR_HANDLE" }, // TODO
  // { label: "LinkedIn", href: "https://linkedin.com/in/..." },
];

/*
 * PROJECTS
 * Order here = order on the page (numbered automatically).
 * `featured: true` floats a project to the top.
 * `image` is optional: drop a screenshot in /public/projects/ and point to it.
 */
export const projects = [
  {
    title: "Maps By FUTA",
    description: "Campus navigation web app that helps FUTA students find any building, office or lecture hall.",
    stack: ["React", "Supabase", "Tailwind"],
    live: "https://mapsbyfuta.xyz",
    code: "https://github.com/Ayotheg/MapsByFutaMig",
    image: "",
    featured: true,
  },
  {
    title: "CAC VOC",
    description: "Website for CAC Agbala Itura, Oke-Odo: services, events and ministry information.",
    stack: ["React", "Tailwind"],
    live: "",
    code: "https://github.com/Ayotheg/CACVOC-Web",
    image: "",
  },
  {
    title: "Kayze Concept",
    description: "Website redesign for Kayze Concept.",
    stack: ["React", "Tailwind"],
    live: "https://kayze-concept.shop",
    code: "https://github.com/Ayotheg/kayze-concept",
    image: "",
  },
  {
    title: "Jossyglamour",
    description: "Client website rebuild.",
    stack: ["JavaScript", "CSS"],
    live: "",
    code: "https://github.com/Ayotheg/JossyGlamour",
    image: "",
  },
];

/*
 * STACK MARQUEE
 * `icon` is a Simple Icons slug. Find slugs at https://simpleicons.org
 * (search the tool, use the name in the URL). No icon? Leave it "" and only the name shows.
 */
export const stack = [
  { name: "HTML", icon: "html5" },
  { name: "CSS", icon: "css" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "React", icon: "react" },
  { name: "Tailwind", icon: "tailwindcss" },
  { name: "Vite", icon: "vite" },
  { name: "Supabase", icon: "supabase" },
  { name: "Firebase", icon: "firebase" },
  { name: "Git", icon: "git" },
  { name: "Figma", icon: "figma" },
  { name: "After Effects", icon: "" },
  { name: "Claude", icon: "claude" },
];

/*
 * EDUCATION: oldest first, it reads top to bottom on the timeline.
 */
export const education = [
  { stage: "Junior Secondary", school: "School name", years: "20XX – 20XX" }, // TODO
  { stage: "Senior Secondary", school: "School name", years: "20XX – 20XX" }, // TODO
  {
    stage: "Tertiary",
    school: "Federal University of Technology, Akure",
    detail: "B.Tech Information Technology",
    years: "20XX – Present", // TODO
  },
];

/*
 * CREATIVE: design, motion, photography, video.
 * Drop files in /public/creative/. `type` is "image" or "video".
 * Videos play muted on loop. Keep clips short (≤ 10s) and small (≤ 3 MB).
 */
export const creative = {
  blurb:
    "Outside code I design, animate and shoot. Brand graphics, motion pieces, commercial photography and video.",
  instagram: "https://instagram.com/YOUR_HANDLE", // TODO
  items: [
    { type: "image", src: "", alt: "Design work" },
    { type: "image", src: "", alt: "Motion piece" },
    { type: "image", src: "", alt: "Photography" },
    { type: "image", src: "", alt: "Design work" },
    { type: "image", src: "", alt: "Commercial shoot" },
    { type: "image", src: "", alt: "Motion piece" },
  ],
};
