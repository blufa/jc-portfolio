import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPortfolioContent, toAssetUrl } from "@/lib/api/public";
import { Reveal } from "@/components/motion/reveal";
import { StatCounter } from "@/components/motion/stat-counter";
import { SkillBar } from "@/components/motion/skill-bar";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("aPropos", "/a-propos");

export default async function AProposPage() {
  const content = await getPortfolioContent();
  const { aPropos, identity } = content;
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["À propos", `${SITE_URL}/a-propos`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <section className="mx-auto grid max-w-[1240px] items-start gap-14 px-5 py-[clamp(40px,7vw,88px)] pb-[clamp(48px,7vw,80px)] nav:grid-cols-2 nav:gap-20 nav:px-10">
        <div className="flex flex-col gap-7">
          <span className="font-mono text-[13px] text-blue">{aPropos.kicker}</span>
          <h1 className="m-0 text-[clamp(46px,7vw,88px)] font-extrabold leading-[0.98] tracking-tight">
            {identity.name.split(" ").slice(0, -1).join(" ")}
            <br />
            {identity.name.split(" ").slice(-1)}
          </h1>
          <span className="text-[clamp(19px,2vw,23px)] font-semibold tracking-tight text-blue">{aPropos.subtitle}</span>
          <p className="m-0 text-[19px] text-ink">{content.profil}</p>
          <p className="m-0 text-muted">{aPropos.secondText}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/parcours"
              className="bg-ink px-6.5 py-[15px] text-[15px] font-bold text-white no-underline hover:bg-blue"
            >
              {aPropos.ctaPrimary}
            </Link>
            <a
              href={toAssetUrl(identity.cvUrl)}
              target="_blank"
              rel="noreferrer"
              className="border border-ink px-6.5 py-3.5 text-[15px] font-bold text-ink no-underline hover:bg-ink hover:text-white"
            >
              {aPropos.ctaSecondary}
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[520px] justify-self-center pr-7 pb-7">
          <div className="absolute bottom-0 right-0 h-[84%] w-[80%] bg-cyan" />
          <div className="relative aspect-[4/5] overflow-hidden bg-bg-light">
            <Image
              src={identity.photoUrl ? toAssetUrl(identity.photoUrl) : "/jean-cutout.png"}
              alt={identity.name}
              fill
              priority
              sizes="(min-width: 900px) 520px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="bg-bg-light">
        <Reveal
          className="mx-auto grid max-w-[1240px] gap-8 px-5 py-[clamp(48px,7vw,88px)] nav:grid-cols-4 nav:px-10"
          childSelector="[data-reveal-item]"
        >
          {content.stats.map((stat) => (
            <div key={stat.l} data-reveal-item className="flex flex-col gap-1">
              <StatCounter value={stat.v} className="text-[clamp(44px,5vw,60px)] font-extrabold leading-none tracking-tight" />
              <span className="text-[15px] text-muted">{stat.l}</span>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-14 px-5 py-[clamp(56px,8vw,104px)] nav:grid-cols-2 nav:gap-18 nav:px-10">
        <div className="flex flex-col gap-5">
          <span className="font-mono text-[13px] text-blue">{aPropos.skillsKicker}</span>
          <div className="flex flex-col">
            {content.skills.map((skill) => (
              <SkillBar key={skill.n} name={skill.n} width={skill.w} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-11">
          <Reveal className="flex flex-col gap-4" childSelector="[data-reveal-item]">
            <span className="font-mono text-[13px] text-blue">{aPropos.formationKicker}</span>
            {content.formations.map((formation) => (
              <div key={formation.t} data-reveal-item className="flex flex-col gap-0.5 border-t border-border pt-3.5">
                <span className="font-mono text-[12.5px] text-muted">{formation.y}</span>
                <span className="text-[19px] font-bold">{formation.t}</span>
                <span className="text-[15px] text-muted">{formation.o}</span>
              </div>
            ))}
          </Reveal>
          <Reveal className="flex flex-col gap-4" childSelector="[data-reveal-item]">
            <span className="font-mono text-[13px] text-blue">{aPropos.certifsKicker}</span>
            {content.certifs.map((certif) => (
              <div key={certif.t} data-reveal-item className="flex flex-col gap-0.5 border-t border-border pt-3.5">
                <span className="text-[17px] font-bold">{certif.t}</span>
                <span className="text-[15px] text-muted">{certif.o}</span>
              </div>
            ))}
          </Reveal>
          <Reveal className="flex flex-col gap-4" childSelector="[data-reveal-item]">
            <span className="font-mono text-[13px] text-blue">{aPropos.languesKicker}</span>
            {content.langues.map((langue) => (
              <div key={langue.n} data-reveal-item className="flex justify-between gap-4 border-t border-border pt-3">
                <span className="font-bold">{langue.n}</span>
                <span className="text-[15px] text-muted">{langue.l}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 py-[clamp(56px,8vw,104px)] nav:px-10">
          <Reveal className="flex flex-col gap-3">
            <span className="font-mono text-[13px] text-cyan">{aPropos.motivKicker}</span>
            <h2 className="m-0 max-w-[720px] text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.08] tracking-tight">
              {aPropos.motivTitle}
            </h2>
          </Reveal>
          <Reveal className="flex flex-col" childSelector="[data-reveal-item]">
            {content.motiv.map((item, index) => (
              <div
                key={item.t}
                data-reveal-item
                className="group grid grid-cols-[56px_1fr] items-start gap-6 border-b border-footer-border py-8 first:border-t nav:grid-cols-[96px_1fr] nav:gap-12"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center bg-blue font-mono text-[15px] font-bold text-white shadow-[6px_6px_0_#1C2738] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 nav:h-14 nav:w-14 nav:text-[17px]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2.5">
                  <span className="text-[clamp(22px,2.6vw,32px)] font-extrabold leading-snug tracking-tight">
                    {item.t}
                  </span>
                  <span className="max-w-[640px] text-[16px] text-line">{item.d}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
