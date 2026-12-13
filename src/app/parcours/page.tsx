import type { Metadata } from "next";
import { getPortfolioContent, listPortfolioProjects, toAssetUrl } from "@/lib/api/public";
import { ParcoursTimeline } from "@/components/content/parcours-timeline";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("parcours", "/parcours");

export default async function ParcoursPage() {
  const [content, projects] = await Promise.all([getPortfolioContent(), listPortfolioProjects()]);
  const { parcours, identity } = content;
  const jobs = projects.filter((p) => p.kind === "pro");
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Parcours", `${SITE_URL}/parcours`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <section className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 pb-6 pt-[clamp(40px,7vw,88px)] nav:px-10">
        <span className="font-mono text-[13px] text-blue">{parcours.kicker}</span>
        <h1 className="m-0 max-w-[900px] text-[clamp(46px,7vw,88px)] font-extrabold leading-[0.98] tracking-tight">
          {parcours.title}
        </h1>
        <a
          href={toAssetUrl(identity.cvUrl)}
          target="_blank"
          rel="noreferrer"
          className="self-start border-b-2 border-blue pb-1 font-bold text-ink no-underline hover:text-blue"
        >
          {parcours.cvLinkLabel}
        </a>
      </section>
      <section className="mx-auto max-w-[1240px] px-5 py-[clamp(24px,4vw,40px)] pb-[clamp(64px,8vw,112px)] nav:px-10">
        <ParcoursTimeline jobs={jobs} />
      </section>
    </>
  );
}
