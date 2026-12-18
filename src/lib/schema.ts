import { SITE, SOCIALS } from "@consts";

const ORIGIN = "https://tomlowndes.co.uk";

export const PERSON_ID = `${ORIGIN}/#person`;
export const ORG_ID = `${ORIGIN}/#organization`;
export const WEBSITE_ID = `${ORIGIN}/#website`;

const sameAs = SOCIALS.map((s) => s.HREF);

// Site-wide entities, emitted on every page
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.NAME,
      url: `${ORIGIN}/`,
      image: `${ORIGIN}/tom-headshot.jpg`,
      jobTitle: "Design lead",
      address: { "@type": "PostalAddress", addressLocality: "Cannock", addressRegion: "Staffordshire", addressCountry: "GB" },
      sameAs,
    },
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.NAME,
      url: `${ORIGIN}/`,
      logo: `${ORIGIN}/og-default.png`,
      founder: { "@id": PERSON_ID },
      address: { "@type": "PostalAddress", addressLocality: "Cannock", addressRegion: "Staffordshire", addressCountry: "GB" },
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE.NAME,
      url: `${ORIGIN}/`,
      inLanguage: "en-GB",
      publisher: { "@id": PERSON_ID },
    },
  ],
};

// Blog posts use Article so crawlers that look for that type (Ahrefs' article check) match it.
// Pages without a publish date (Uses) pass type: "WebPage".
export function articleSchema(opts: {
  type?: string;
  url: string;
  headline: string;
  description: string;
  image?: string;
  published?: Date;
  modified?: Date;
}) {
  let modified = opts.modified ?? opts.published;
  if (opts.published && modified && modified.getTime() < opts.published.getTime()) {
    modified = opts.published;
  }
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "Article",
    headline: opts.headline,
    description: opts.description,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.published && { datePublished: opts.published.toISOString() }),
    ...(modified && { dateModified: modified.toISOString() }),
    author: { "@type": "Person", "@id": PERSON_ID, name: SITE.NAME, url: `${ORIGIN}/` },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": opts.url },
    url: opts.url,
    isPartOf: { "@id": WEBSITE_ID },
  };
}
