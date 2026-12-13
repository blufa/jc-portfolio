import type { Metadata } from "next";

export const SITE_URL = "https://jeanclaudecamara.com";

export const PAGE_META = {
  accueil: {
    title: "Jean Claude Camara | Tech Lead Backend Java, Conakry",
    description:
      "Jean Claude Camara, Tech Lead Backend Java et architecte microservices à Conakry, Guinée. Fondateur de Blufa Group. Java, Spring Boot, Kafka, Docker, CI/CD.",
  },
  aPropos: {
    title: "À propos | Jean Claude Camara",
    description:
      "Parcours, compétences, formations et certifications de Jean Claude Camara, ingénieur backend Java et fondateur de Blufa Group, Conakry.",
  },
  parcours: {
    title: "Parcours professionnel | Jean Claude Camara",
    description:
      "Expériences professionnelles de Jean Claude Camara : Modelsis, Atos, Global Itec, GUIM, et projets entrepreneuriaux (Blufa Group, SIGEP, Blufa Edu).",
  },
  projets: {
    title: "Projets | Jean Claude Camara",
    description:
      "Projets personnels et professionnels de Jean Claude Camara : plateformes Fintech, Monétique, gestion documentaire, ERP et SaaS multi-tenant.",
  },
  enseignement: {
    title: "Enseignement et formation | Jean Claude Camara",
    description:
      "Jean Claude Camara, coach formateur en développement backend Java et méthodes Agile, à Blufa Group et à l'Université Amadou Dieng.",
  },
  travailler: {
    title: "Travailler avec moi | Jean Claude Camara",
    description:
      "Missions de développement backend, architecture microservices, audit technique et formation : comment travailler avec Jean Claude Camara.",
  },
  contact: {
    title: "Contact | Jean Claude Camara",
    description: "Contactez Jean Claude Camara pour une mission, une collaboration ou une question technique.",
  },
} as const;

export function buildMetadata(
  key: keyof typeof PAGE_META,
  path: string,
  overrides?: { title?: string; description?: string; image?: string; type?: "website" | "article" },
): Metadata {
  const base = PAGE_META[key];
  const title = overrides?.title ?? base.title;
  const description = (overrides?.description ?? base.description).replace(/\s+/g, " ").trim().slice(0, 300);
  const url = `${SITE_URL}${path}`;
  const image = overrides?.image ?? `${SITE_URL}/blufa-mark.png`;
  const type = overrides?.type ?? "website";

  return {
    title,
    description,
    alternates: { canonical: url, languages: { fr: url, "x-default": url } },
    openGraph: { title, description, url, siteName: "Jean Claude Camara", locale: "fr_GN", type, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const PERSON_JSON_LD = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Jean Claude Camara",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/jean-cutout.png`,
  jobTitle: "Tech Lead Backend Java",
  description: PAGE_META.accueil.description,
  email: "jeccam38@gmail.com",
  telephone: "+224614324299",
  address: { "@type": "PostalAddress", addressLocality: "Conakry", addressCountry: "GN" },
  worksFor: { "@type": "Organization", name: "Blufa Group", url: "https://www.blufagroup.com" },
  sameAs: ["https://www.blufagroup.com"],
  knowsAbout: ["Java", "Spring Boot", "Microservices", "Kafka", "Docker", "Architecture logicielle"],
};

export const SITE_JSON_LD = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  url: `${SITE_URL}/`,
  name: "Jean Claude Camara",
  inLanguage: "fr",
  publisher: { "@id": `${SITE_URL}/#person` },
};

export function breadcrumbJsonLd(crumbs: Array<[name: string, url: string]>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, item], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item,
    })),
  };
}

export function jsonLdScript(graph: Array<object | null | undefined>): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph.filter(Boolean) }).replace(
    /</g,
    "\\u003c",
  );
}
