// Used at build time only (scripts/prerender.mjs): renders the page to static
// HTML and builds the structured data Google reads, both from content.js.
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { contact, education, intro, site } from "./data/content.js";

export function render() {
  return renderToString(<App />);
}

export function structuredData() {
  // Every http(s) profile link in the contact list, except WhatsApp.
  const sameAs = [
    ...new Set(
      contact.rows
        .map((r) => r.href)
        .filter((h) => /^https?:\/\//.test(h) && !h.includes("wa.me")),
    ),
  ];
  const latestSchool = education.at(-1)?.school;
  const description = intro.paragraphs[1]?.replace(/[{}]/g, "");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}#person`,
        name: site.name,
        alternateName: site.alternateNames,
        url: site.url,
        image: `${site.url}og.png`,
        jobTitle: site.role,
        description,
        email: `mailto:${site.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.split(",")[0].trim(),
          addressCountry: "NG",
        },
        ...(latestSchool && {
          alumniOf: { "@type": "CollegeOrUniversity", name: latestSchool },
        }),
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}#website`,
        name: site.name,
        url: site.url,
        publisher: { "@id": `${site.url}#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}#profile`,
        url: site.url,
        name: `${site.name} · ${site.role}`,
        mainEntity: { "@id": `${site.url}#person` },
      },
    ],
  };
}
