import type { Metadata } from "next";
import Link from "next/link";
import { getPortfolioContent } from "@/lib/api/public";
import { Reveal } from "@/components/motion/reveal";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("travailler", "/travailler");

export default async function TravaillerPage() {
  const content = await getPortfolioContent();
  const { travailler } = content;
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Travailler avec moi", `${SITE_URL}/travailler`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <section className="relative overflow-hidden bg-blue text-white">
        <div className="pointer-events-none absolute -bottom-[160px] -right-[100px] h-[520px] w-[520px] rounded-full border-2 border-white bg-white/[0.14]" />
        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-7 px-5 py-[clamp(48px,8vw,104px)] nav:px-10">
          <span className="font-mono text-[13px] text-white">{travailler.kicker}</span>
          <h1 className="m-0 max-w-[960px] text-[clamp(44px,7vw,88px)] font-extrabold leading-[0.98] tracking-tight">
            {travailler.title}
          </h1>
          <p className="m-0 max-w-[640px] text-[clamp(18px,2vw,21px)]">{travailler.description}</p>
          <Link
            href="/contact"
            className="self-start bg-white px-7.5 py-4 font-bold text-ink no-underline hover:bg-ink hover:text-white"
          >
            {travailler.cta}
          </Link>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 py-[clamp(56px,8vw,104px)] nav:px-10">
        <div className="flex flex-col gap-3.5">
          <span className="font-mono text-[13px] text-blue">{travailler.formatsKicker}</span>
          <h2 className="m-0 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.05] tracking-tight">
            {travailler.formatsTitle}
          </h2>
        </div>
        <Reveal
          className="grid gap-px border border-border-2 bg-border-2 nav:grid-cols-4"
          childSelector="[data-reveal-item]"
        >
          {content.formats.map((format) => (
            <div key={format.tag} data-reveal-item className="flex min-h-[420px] flex-col gap-4.5 bg-white p-7.5">
              <span className="font-mono text-[12.5px] text-blue">{format.tag}</span>
              <span className="text-[26px] font-extrabold leading-[1.15] tracking-tight">{format.t}</span>
              <span className="text-[15.5px] text-muted">{format.d}</span>
              <div className="mt-1 flex flex-col">
                {format.items.map((item) => (
                  <div key={item} className="grid grid-cols-[18px_minmax(0,1fr)] gap-1.5 border-t border-border py-2 text-[15px]">
                    <span className="font-bold text-blue">+</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-auto self-start border-b-2 border-blue pb-1 font-bold no-underline hover:text-blue"
              >
                Demander un devis →
              </Link>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 py-[clamp(56px,8vw,96px)] nav:px-10">
          <div className="flex flex-col gap-3.5">
            <span className="font-mono text-[13px] text-cyan">{travailler.methodeKicker}</span>
            <h2 className="m-0 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.05] tracking-tight">
              {travailler.methodeTitle}
            </h2>
          </div>
          <Reveal className="grid gap-8 nav:grid-cols-4" childSelector="[data-reveal-item]">
            {content.etapes.map((etape) => (
              <div key={etape.n} data-reveal-item className="flex flex-col gap-3 border-t-2 border-blue pt-5">
                <span className="font-mono text-[14px] text-cyan">{etape.n}</span>
                <span className="text-[22px] font-bold">{etape.t}</span>
                <span className="text-[15.5px] text-line">{etape.d}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-10 px-5 py-[clamp(56px,8vw,96px)] nav:grid-cols-2 nav:gap-20 nav:px-10">
        <h2 className="m-0 max-w-[700px] text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.08] tracking-tight">
          {travailler.crossPromoTitle}
        </h2>
        <div className="flex flex-col gap-5">
          <p className="m-0 text-muted">{travailler.crossPromoText}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.blufagroup.com"
              target="_blank"
              rel="noreferrer"
              className="bg-ink px-6.5 py-3.5 font-bold text-white no-underline hover:bg-blue"
            >
              {travailler.crossPromoLinkLabel}
            </a>
            <Link
              href="/contact"
              className="border border-ink px-6.5 py-3 font-bold text-ink no-underline hover:bg-ink hover:text-white"
            >
              {travailler.crossPromoButton}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
