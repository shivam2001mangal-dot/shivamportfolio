import { person, skills } from "@/lib/content";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";

const home = `${siteUrl}/`;

/** Tells search engines who the page is about. Every fact here is also visible on the page. */
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${home}#website`, url: home, name: person.name, inLanguage: "en-IN" },
    {
      "@type": "ProfilePage",
      "@id": `${home}#page`,
      url: home,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${home}#website` },
      mainEntity: { "@id": `${home}#person` },
    },
    {
      "@type": "Person",
      "@id": `${home}#person`,
      name: person.name,
      url: home,
      email: `mailto:${person.email}`,
      sameAs: [person.linkedin],
      description:
        "PGDM student at IMT Ghaziabad with 41 months of experience as Operations Manager of an HP Gas LPG distributorship.",
      affiliation: { "@type": "CollegeOrUniversity", name: "IMT Ghaziabad", alternateName: "Institute of Management Technology, Ghaziabad" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Kalinga Institute of Industrial Technology", alternateName: "KIIT" },
      knowsAbout: ["Operations management", "Supply chain management", "Distribution operations", "Inventory reconciliation", ...skills.map((s) => s.name)],
      award: "Winner, DAV National Kho-Kho Tournament (team)",
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
