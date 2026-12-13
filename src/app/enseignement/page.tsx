import type { Metadata } from "next";
import Link from "next/link";
import { getPortfolioContent } from "@/lib/api/public";
import { Reveal } from "@/components/motion/reveal";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("enseignement", "/enseignement");

export default async function EnseignementPage() {
  const content = await getPortfolioContent();
  const { enseignement } = content;
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Enseignement", `${SITE_URL}/enseignement`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage: "linear-gradient(#1C2738 1px,transparent 1px),linear-gradient(90deg,#1C2738 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -right-[90px] -top-[110px] h-[480px] w-[480px] rounded-full border-2 border-blue bg-blue/[0.18]" />
        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-6.5 px-5 py-[clamp(48px,8vw,104px)] nav:px-10">
          <span className="font-mono text-[13px] text-cyan">{enseignement.kicker}</span>
          <h1 className="m-0 max-w-[900px] text-[clamp(44px,7vw,88px)] font-extrabold leading-[0.98] tracking-tight">
            {enseignement.title}
          </h1>
          <p className="m-0 max-w-[640px] text-[clamp(18px,2vw,21px)] text-pale-2">{enseignement.description}</p>
        </div>
      </section>

      <Reveal
        className="mx-auto flex max-w-[1240px] flex-col px-5 py-[clamp(56px,8vw,104px)] nav:px-10"
        childSelector="[data-reveal-item]"
      >
        {content.cours.map((cours) => (
          <div
            key={cours.n}
            data-reveal-item
            className="grid gap-5 border-t-2 border-ink py-10 nav:grid-cols-2 nav:gap-14"
          >
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[13px] text-blue">
                {cours.n} · {cours.org}
              </span>
              <span className="text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.08] tracking-tight">
                {cours.t}
              </span>
              <span className="font-semibold text-muted">{cours.role}</span>
            </div>
            <div className="flex flex-col gap-4.5">
              <span className="text-[17px] text-muted">{cours.d}</span>
              <div className="flex flex-wrap gap-1.5">
                {cours.themes.map((theme) => (
                  <span key={theme} className="bg-pale-2 px-2.5 py-1.5 font-mono text-[12.5px]">
                    {theme}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
        <div className="border-t-2 border-ink" />
      </Reveal>

      <section className="bg-blue text-white">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-7 px-5 py-[clamp(48px,7vw,88px)] nav:px-10">
          <h2 className="m-0 max-w-[700px] text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-tight">
            {enseignement.ctaBannerTitle}
          </h2>
          <Link
            href="/contact"
            className="bg-white px-8 py-4.5 font-bold text-ink no-underline hover:bg-ink hover:text-white"
          >
            {enseignement.ctaBannerButton}
          </Link>
        </div>
      </section>
    </>
  );
}
