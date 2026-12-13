import type { Metadata } from "next";
import Link from "next/link";
import { getPortfolioContent, listPortfolioProjects } from "@/lib/api/public";
import { HeroIntro } from "@/components/content/hero-intro";
import { ProjectVisual } from "@/components/content/project-visual";
import { Reveal } from "@/components/motion/reveal";
import { StatCounter } from "@/components/motion/stat-counter";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("accueil", "/");

export default async function HomePage() {
  const [content, projects] = await Promise.all([getPortfolioContent(), listPortfolioProjects()]);
  const { home, identity } = content;
  const persoHome = projects.filter((p) => p.kind === "perso").slice(0, 3);

  return (
    <>
      <HeroIntro home={home} identity={identity} />

      {/* Du code à la production (stack) */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: "linear-gradient(#1C2738 1px,transparent 1px),linear-gradient(90deg,#1C2738 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <Reveal
          className="relative mx-auto flex max-w-[1240px] flex-col gap-14 px-5 py-[clamp(56px,8vw,104px)] nav:px-10"
          childSelector="[data-reveal-item]"
        >
          <div data-reveal-item className="flex max-w-[700px] flex-col gap-3.5">
            <span className="font-mono text-[13px] text-cyan">{home.stackKicker}</span>
            <h2 className="m-0 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.05] tracking-tight">
              {home.stackTitle}
            </h2>
          </div>
          <div className="grid gap-8 tablet:grid-cols-2 nav:grid-cols-4">
            {content.stack.map((category) => (
              <div key={category.n} data-reveal-item className="flex flex-col gap-5">
                <div className="flex items-center">
                  <span className="flex h-11 w-11 flex-none items-center justify-center bg-blue font-mono text-sm font-semibold">
                    {category.n}
                  </span>
                  <span className="h-px flex-1 bg-footer-border" />
                  <span className="px-2.5 text-cyan">→</span>
                </div>
                <span className="text-[22px] font-bold tracking-tight">{category.t}</span>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span key={item} className="border border-footer-border px-2.5 py-1.5 font-mono text-[13px] text-pale-2">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Chiffres */}
      <Reveal
        className="mx-auto grid max-w-[1240px] gap-10 px-5 py-[clamp(56px,8vw,96px)] tablet:grid-cols-2 nav:grid-cols-4 nav:px-10"
        childSelector="[data-reveal-item]"
      >
        {content.stats.map((stat) => (
          <div key={stat.l} data-reveal-item className="flex flex-col gap-1.5 border-t-4 border-blue bg-bg-light p-6 pb-6.5">
            <StatCounter
              value={stat.v}
              className="text-[clamp(52px,6vw,76px)] font-extrabold leading-none tracking-tight"
            />
            <span className="max-w-[220px] text-[15.5px] text-muted">{stat.l}</span>
          </div>
        ))}
      </Reveal>

      {/* Par où commencer */}
      <section className="bg-bg-light">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-[clamp(56px,8vw,104px)] nav:grid-cols-2 nav:gap-20 nav:px-10">
          <Reveal className="flex flex-col gap-5 nav:sticky nav:top-[110px] nav:self-start">
            <span className="font-mono text-[13px] text-blue">{home.parOuKicker}</span>
            <h2 className="m-0 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.05] tracking-tight">
              {home.parOuTitle}
            </h2>
            <p className="m-0 max-w-[420px] text-muted">{home.parOuDescription}</p>
            <Link
              href="/travailler"
              className="self-start border-b-2 border-blue pb-1 font-bold text-ink no-underline hover:text-blue"
            >
              {home.parOuCta}
            </Link>
          </Reveal>
          <Reveal className="flex flex-col" childSelector="[data-reveal-item]">
            {content.cas.map((item) => (
              <Link
                key={item.n}
                href="/travailler"
                data-reveal-item
                className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 border-t border-line py-8 no-underline hover:bg-pale-2"
              >
                <span className="pl-1 font-mono font-semibold text-blue">{item.n}</span>
                <div className="flex flex-col gap-2.5">
                  <span className="text-[clamp(21px,2.3vw,26px)] font-bold leading-[1.25] tracking-tight text-ink">
                    {item.t}
                  </span>
                  <span className="text-[16px] text-muted">{item.d}</span>
                  <span className="font-bold text-[14.5px] text-blue">{item.cta} →</span>
                </div>
              </Link>
            ))}
            <div className="border-t border-line" />
          </Reveal>
        </div>
      </section>

      {/* Enseignement (teaser) */}
      <section className="border-y border-[#C9D9F5] bg-pale-2">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 py-[clamp(56px,8vw,104px)] nav:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex max-w-[700px] flex-col gap-3.5">
              <span className="font-mono text-[13px] text-blue">{home.ensKicker}</span>
              <h2 className="m-0 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.05] tracking-tight">
                {home.ensTitle}
              </h2>
            </div>
            <Link href="/enseignement" className="font-bold text-ink no-underline hover:text-blue">
              {home.ensCta}
            </Link>
          </div>
          <Reveal className="grid gap-5 tablet:grid-cols-2 nav:grid-cols-4" childSelector="[data-reveal-item]">
            {content.cours.map((cours) => (
              <Link
                key={cours.n}
                href="/enseignement"
                data-reveal-item
                className="flex min-h-[260px] flex-col gap-3.5 border-t-4 border-ink bg-white p-6.5 pb-7 text-ink no-underline shadow-[6px_6px_0_#0068FF] transition-transform duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <span className="font-mono text-[12.5px] text-blue">{cours.org}</span>
                <span className="text-[24px] font-extrabold leading-[1.15] tracking-tight">{cours.t}</span>
                <span className="text-[15px] text-muted">{cours.d}</span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Projets en vedette */}
      <section className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 py-[clamp(56px,8vw,104px)] nav:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-3.5">
            <span className="font-mono text-[13px] text-blue">{home.projKicker}</span>
            <h2 className="m-0 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.05] tracking-tight">
              {home.projTitle}
            </h2>
          </div>
          <Link href="/projets" className="font-bold text-ink no-underline hover:text-blue">
            {home.projCta}
          </Link>
        </div>
        <Reveal className="grid gap-7 tablet:grid-cols-2 nav:grid-cols-3" childSelector="[data-reveal-item]">
          {persoHome.map((project) => (
            <Link
              key={project.slug}
              href={`/projets/${project.slug}`}
              data-reveal-item
              className="group flex flex-col gap-4.5 no-underline"
            >
              <ProjectVisual
                slug={project.slug}
                name={project.name}
                img={project.img}
                className="aspect-[4/3] border border-ink shadow-[8px_8px_0_#CFE0FF] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <div className="mt-2 flex flex-col gap-1.5 border-t-2 border-ink pt-4">
                <span className="font-mono text-[12.5px] text-blue">
                  {project.period} · {project.role}
                </span>
                <span className="text-[24px] font-bold tracking-tight text-ink">{project.name}</span>
                <span className="line-clamp-3 text-[15px] text-muted">{project.ctx}</span>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* Positionnement */}
      <section className="border-y border-border">
        <Reveal
          className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-[clamp(56px,8vw,104px)] nav:grid-cols-2 nav:gap-20 nav:px-10"
          childSelector="[data-reveal-item]"
        >
          <p
            data-reveal-item
            className="m-0 text-[clamp(24px,3vw,38px)] font-semibold leading-[1.25] tracking-tight"
          >
            {home.positionnementQuote}
          </p>
          <div data-reveal-item className="flex flex-col gap-4.5">
            <p className="m-0 text-muted">{content.profil}</p>
            <Link
              href="/a-propos"
              className="self-start border-b-2 border-blue pb-1 font-bold text-ink no-underline hover:text-blue"
            >
              {home.positionnementCta}
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Bandeau CTA */}
      <section className="bg-blue text-white">
        <Reveal className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-8 px-5 py-[clamp(56px,8vw,96px)] nav:px-10">
          <h2 className="m-0 max-w-[720px] text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.08] tracking-tight">
            {home.ctaBannerTitle}
          </h2>
          <Link
            href="/contact"
            className="bg-white px-8 py-4.5 text-[16px] font-bold text-ink no-underline transition-transform duration-300 hover:scale-105 hover:bg-ink hover:text-white"
          >
            {home.ctaBannerButton}
          </Link>
        </Reveal>
      </section>
    </>
  );
}
